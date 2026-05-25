from rest_framework import serializers
from .models import Project, ProjectMember
from users.serializers import UserSerializer

class ProjectMemberSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    class Meta:
        model = ProjectMember
        fields = ['user', 'role']

class ProjectSerializer(serializers.ModelSerializer):
    owner = UserSerializer(read_only=True)
    project_members = ProjectMemberSerializer(
        source='projectmember_set', many=True, read_only=True
    )
    class Meta:
        model = Project
        fields = ['id', 'name', 'description', 'owner', 'project_members', 'created_at']