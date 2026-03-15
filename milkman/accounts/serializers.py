from rest_framework import serializers
from .models import User
from customer.models import Customer

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    phone = serializers.CharField(write_only=True)
    address = serializers.CharField(write_only=True, required=False, allow_blank=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'phone', 'address']

    def create(self, validated_data):
        phone = validated_data.pop('phone')
        address = validated_data.pop('address', '')
        password = validated_data.pop('password')
        
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=password,
            role='customer'
        )
        
        Customer.objects.create(
            user=user,
            phone=phone,
            address=address
        )
        
        return user
