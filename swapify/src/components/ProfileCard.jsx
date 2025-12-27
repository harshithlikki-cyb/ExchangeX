const ProfileCard = ({ user }) => {
  return (
    <div className="card p-6">
      <div className="flex items-center space-x-4 mb-4">
        <img 
          src={user.profilePhoto} 
          alt={user.name}
          className="w-20 h-20 rounded-full"
        />
        <div>
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-gray-600">📍 {user.location}</p>
        </div>
      </div>
      <div className="space-y-2 text-gray-700">
        <p><strong>Education:</strong> {user.education}</p>
        <p><strong>Bio:</strong> {user.bio}</p>
      </div>
    </div>
  );
};

export default ProfileCard;
