
import json

from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.core.validators import validate_email
from django.core.exceptions import ValidationError
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from django.http import JsonResponse

from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Profile
from .permission import IsCitizen
from django.views.decorators.csrf import csrf_exempt

@csrf_exempt
def register(request):

    if request.method != "POST":
        return JsonResponse(
            {"error": "Method not allowed"},
            status=405
        )

    try:
        data = json.loads(request.body)

        full_name = data.get("fullName", "").strip()
        email = data.get("email", "").strip().lower()
        phone = data.get("phone", "").strip()
        password = data.get("password", "")
        confirm_password = data.get("confirm_password")

        # Required field validation
        if not full_name or not email or not password:
            return JsonResponse(
                {"error": "Required fields are missing"},
                status=400
            )

        # Confirm password validation
        if confirm_password is not None and password != confirm_password:
            return JsonResponse(
                {"error": "Passwords do not match"},
                status=400
            )

        # Email validation
        try:
            validate_email(email)
        except ValidationError:
            return JsonResponse(
                {"error": "Enter a valid email address"},
                status=400
            )

        # Duplicate email validation
        if User.objects.filter(email__iexact=email).exists():
            return JsonResponse(
                {"error": "Email already exists"},
                status=400
            )

        # Password validation
        try:
            validate_password(password)
        except ValidationError as e:
            return JsonResponse(
                {"errors": e.messages},
                status=400
            )

        # Create user and profile
        with transaction.atomic():

            user = User.objects.create_user(
                username=email,
                email=email,
                password=password,
                first_name=full_name
            )

            Profile.objects.create(
                user=user,
                phone=phone,
                role="citizen"
            )

        return JsonResponse(
            {"message": "Registration Successful"},
            status=201
        )

    except json.JSONDecodeError:
        return JsonResponse(
            {"error": "Invalid JSON data"},
            status=400
        )


@csrf_exempt
def custom_login(request):

    if request.method != "POST":
        return JsonResponse(
            {"message": "Method not allowed"},
            status=405
        )

    try:
        data = json.loads(request.body)

        email = data.get("email", "").strip().lower()
        password = data.get("password", "")
        requested_role = data.get("role")

        if not email or not password:
            return JsonResponse(
                {"error": "Email and password are required"},
                status=400
            )

        user = authenticate(
            request,
            username=email,
            password=password
        )

        if user is None:
            return JsonResponse(
                {"message": "Invalid credentials"},
                status=401
            )

        # Check profile existence
        try:
            actual_role = user.profile.role
        except Profile.DoesNotExist:
            return JsonResponse(
                {"error": "User profile not found"},
                status=404
            )

        # Role validation
        if requested_role != actual_role:
            return JsonResponse(
                {"message": "Role mismatch"},
                status=403
            )

        # Generate JWT tokens
        refresh = RefreshToken.for_user(user)

        return JsonResponse({
            "message": "Login successful",
            "refresh": str(refresh),
            "access": str(refresh.access_token),
            "role": actual_role
        })

    except json.JSONDecodeError:
        return JsonResponse(
            {"error": "Invalid JSON data"},
            status=400
        )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_profile(request):

    user = request.user

    return Response({
        "fullName": user.first_name,
        "email": user.email,
        "phone": user.profile.phone,
        "role": user.profile.role
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated, IsCitizen])
def citizen_dashboard(request):

    return Response({
        "message": "Welcome Citizen"
    })
