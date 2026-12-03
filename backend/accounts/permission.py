from rest_framework.permissions import BasePermission

class IsCitizen(BasePermission):
    def has_permission(self, request, view):
        

        if request.user.profile.role == 'citizen':
            return True
        else:
            return False
    
class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        
        if request.user.profile.role == 'admin':
            return True
        else:
            return False

class IsStaff(BasePermission):
    def has_permission(self, request, view):
        
        if request.user.profile.role == 'staff':
            return True
        else:
            return False