from accounts.permission import IsCitizen
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from .serializers import ComplaintSerializer
from .models import Complaint
@api_view(['POST'])
@permission_classes([IsAuthenticated, IsCitizen])
def create_complaint(request):

    serializer = ComplaintSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(user=request.user)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )
@api_view(['GET'])
@permission_classes([IsAuthenticated, IsCitizen])
def my_complaints(request):
    complaint =Complaint.objects.filter(user=request.user)
    serializer =ComplaintSerializer(complaint,many=True)
    return Response(
        serializer.data,
        status=status.HTTP_200_OK
    )

    