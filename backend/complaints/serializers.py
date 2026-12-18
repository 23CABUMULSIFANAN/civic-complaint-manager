from rest_framework import serializers
from .models import Complaint

class ComplaintSerializer(serializers.ModelSerializer):
    class Meta:
        model = Complaint
        # fields = '__all__'
        fields = ['id', 'title', 'description', 'category', 'priority', 'location',
          'status', 'assigned_to', 'remarks', 'created_at', 'updated_at'] #explicit field
        read_only_fields = ['user','assigned_to','remarks', 'status', 'created_at','updated_at']