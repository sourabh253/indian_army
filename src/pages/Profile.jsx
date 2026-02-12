import ProfileForm from '../components/forms/ProfileForm.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useSoldiers } from '../context/SoldierContext.jsx'

const Profile = () => {
  const { user } = useAuth()
  const { getSoldierByOwner } = useSoldiers()
  const existing = getSoldierByOwner(user.email)

  return (
    <div className="space-y-8">
      <header className="military-panel rounded-3xl border border-sand/30 p-6">
        <p className="text-xs uppercase tracking-[0.4em] text-sand/60">Soldier access</p>
        <h1 className="font-display text-3xl">Update Deployment</h1>
        <p className="mt-2 text-sm text-sand/70">
          Fill this profile so that Head Officers receive instant visibility on your rank, regiment, and current base.
        </p>
        {existing && (
          <p className="mt-4 text-xs text-sand/60">
            Last synced on {new Date(existing.updatedAt).toLocaleString('en-IN')}.
          </p>
        )}
      </header>
      <ProfileForm />
    </div>
  )
}

export default Profile
