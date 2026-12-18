from django.db import models
from django.contrib.auth.models import User

class Complaint(models.Model):

    CATEGORY_CHOICES = [
        ("road", "Road"),
        ("water", "Water"),
        ("electricity", "Electricity"),
        ("sanitation", "Sanitation"),
        ("others", "Others"),
    ]

    PRIORITY_CHOICES = [
        ("low", "Low"),
        ("medium", "Medium"),
        ("high", "High"),
    ]

    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("in_progress", "In Progress"),
        ("resolved", "Resolved"),
    ]

    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="complaints"
    )
    assigned_to = models.ForeignKey(
        User, on_delete=models.SET_NULL,
        null=True, blank=True, related_name="assigned_complaints"
    )
    remarks = models.TextField(blank=True)
    title = models.CharField(max_length=300)
    description = models.CharField(max_length=500)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    priority = models.CharField(max_length=10, choices=PRIORITY_CHOICES, default="medium")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="pending")
    location = models.CharField(max_length=150)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

