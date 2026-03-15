from django.db import models
from django.conf import settings   # ✅ IMPORTANT

class Customer(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,   # ✅ FIXED
        on_delete=models.CASCADE
    )
    phone = models.CharField(max_length=15)
    address = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True, null=True, blank=True)

    def __str__(self):
        return self.user.username