import { createContext, useContext, useEffect, useState } from 'react'
import { generateId, readStorage, writeStorage } from '../utils/storage.js'

const USERS_KEY = 'army_users'
const ACTIVE_USER_KEY = 'army_active_user'

const fallbackOfficer = {
  id: 'officer-guardian',
  name: 'Col. Arjun Pratap',
  email: 'officer@indianarmy.in',
  password: 'bharat',
  role: 'officer',
}

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => readStorage(USERS_KEY, [fallbackOfficer]))
  const [user, setUser] = useState(() => readStorage(ACTIVE_USER_KEY, null))

  useEffect(() => {
    writeStorage(USERS_KEY, users)
  }, [users])

  useEffect(() => {
    writeStorage(ACTIVE_USER_KEY, user)
  }, [user])

  const signup = ({ name, email, password, role }) => {
    if (!role) {
      throw new Error('Select a role to continue')
    }

    const normalizedEmail = email?.trim().toLowerCase()
    const duplicate = users.find(
      (account) => account.email === normalizedEmail && account.role === role,
    )

    if (duplicate) {
      throw new Error('Account already exists for this role')
    }

    const profile = {
      id: generateId('usr'),
      name: name?.trim(),
      email: normalizedEmail,
      password,
      role,
    }

    setUsers((prev) => [...prev, profile])
    setUser(profile)
    return profile
  }

  const login = ({ email, password, role }) => {
    const normalizedEmail = email?.trim().toLowerCase()
    const account = users.find(
      (entry) => entry.email === normalizedEmail && entry.role === role,
    )

    if (!account || account.password !== password) {
      throw new Error('Invalid credentials')
    }

    setUser(account)
    return account
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role ?? null,
        isOfficer: user?.role === 'officer',
        isSoldier: user?.role === 'soldier',
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)