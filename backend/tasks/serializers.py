from rest_framework import serializers
from .models import Task
from users.serializers import UserSerializer

class TaskSerializer(serializers.ModelSerializer):
    assignee_details = UserSerializer(source='assignee', read_only=True)
    created_by_details = UserSerializer(source='created_by', read_only=True)

    class Meta:
        model = Task
        fields = [
            'id','title','description','status','priority',
            'due_date','project','assignee','assignee_details',
            'created_by','created_by_details','created_at'
        ]
        read_only_fields = ['created_by']