from django.db import models
from django.contrib.auth.models import User
class Profile(models.Model):
    Role_Choices=[
         ('citizen', 'Citizen'),
        ('staff', 'Staff'),
        ('admin', 'Admin'),
    ]

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE
    )
    phone = models.CharField(max_length=15, blank=True)
    role=models.CharField(
        max_length=20,
        choices=Role_Choices,
        default='citizen'
    )
    created_at = models.DateTimeField(auto_now_add=True)