import ProfileForm from "../components/profile/ProfileForm.jsx";
import DeleteAccount from "../components/profile/DeleteAccount.jsx";

export default function ProfilePage() {
  return (
    <div className="page profile-page">
      <h1>My profile</h1>
      <p className="muted">Update your name or change your profile picture.</p>

      <ProfileForm />
      <DeleteAccount />
    </div>
  );
}