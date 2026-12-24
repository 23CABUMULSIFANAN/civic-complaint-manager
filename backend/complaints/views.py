from accounts.permission import IsCitizen
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated,AllowAny
from .serializers import ComplaintSerializer
from .models import Complaint,User

def get_temp_user(request):
    if request.user and request.user.is_authenticated:
        return request.user
    return User.objects.first()


@api_view(['POST'])
@permission_classes([IsAuthenticated, IsCitizen])
# @permission_classes([AllowAny])
def create_complaint(request):
    user = get_temp_user(request)
    if not user:
        return Response(
            {"error": "No user found in database. Create a user first."},
            status=status.HTTP_400_BAD_REQUEST,
        )
    serializer = ComplaintSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(user=user)

        return Response(
            {"message" :"Complaint Created Successfully!",
               "data": serializer.data},
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )
@api_view(['GET'])
@permission_classes([IsAuthenticated, IsCitizen])
# @permission_classes([AllowAny])
def my_complaints(request):
    user = get_temp_user(request)
    complaint =Complaint.objects.filter(user=user)
    serializer =ComplaintSerializer(complaint,many=True)
    return Response(
        serializer.data,
        status=status.HTTP_200_OK
    )
from django.shortcuts import get_object_or_404
@api_view(["GET"])
@permission_classes([IsAuthenticated,IsCitizen])            
# @permission_classes([AllowAny])
def complaint_detail(request,pk):
    complaint = get_object_or_404(Complaint,pk=pk,user= request.user)
    serializer = ComplaintSerializer(complaint)
    return Response (serializer.data)


@api_view(["GET"])
# @permission_classes([AllowAny])
def complaint_choices(request):
    categories = [{"value": k, "label": v} for k, v in Complaint.CATEGORY_CHOICES]
    priorities = [{"value": k, "label": v} for k, v in Complaint.PRIORITY_CHOICES]
    return Response({"categories": categories, "priorities": priorities})
    