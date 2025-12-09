import { ref } from 'vue'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api/auth'

const isLoggedIn = ref(false)
const user = ref(null)
const error = ref('')

const initAuth = () => {
  const authData = localStorage.getItem('learnify_auth')
  if (authData) {
    const parsed = JSON.parse(authData)
    isLoggedIn.value = true
    user.value = parsed.user
  }
}

initAuth()

const signup = async (name, email, password, confirmPassword, router) => {
  error.value = ''
  if (!name || !email || !password || !confirmPassword) {
    error.value = 'Please fill in all fields'
    return
  }
  if (password !== confirmPassword) {
    error.value = 'Passwords do not match'
    return
  }
  try {
    const response = await axios.post(`${API_URL}/signup`, { name, email, password })
    const { token, user: userData } = response.data
    localStorage.setItem('learnify_auth', JSON.stringify({ token, user: userData }))
    isLoggedIn.value = true
    user.value = userData
    error.value = '' // Clear any previous errors
    router.push('/dashboard')
  } catch (err) {
    error.value = err.response?.data?.message || 'Email already in use or invalid data'
  }
}

const login = async (email, password, router) => {
  error.value = ''
  if (!email || !password) {
    error.value = 'Please fill in all fields'
    return
  }
  try {
    const response = await axios.post(`${API_URL}/login`, { email, password })
    const { token, user: userData } = response.data
    localStorage.setItem('learnify_auth', JSON.stringify({ token, user: userData }))
    isLoggedIn.value = true
    user.value = userData
    error.value = '' // Clear any previous errors
    router.push('/dashboard')
  } catch (err) {
    error.value = err.response?.data?.message || 'Invalid email or password'
  }
}

const logout = (router) => {
  localStorage.removeItem('learnify_auth')
  localStorage.removeItem('token')
  isLoggedIn.value = false
  user.value = null
  if (router) {
    router.push('/')
  }
}

const getUser = () => user.value

const isAuthenticated = () => isLoggedIn.value

const useAuthStore = () => ({
  isLoggedIn,
  user,
  error,
  signup,
  login,
  logout,
  getUser,
  isAuthenticated
})

export { isLoggedIn, user, error, signup, login, logout, getUser, isAuthenticated, useAuthStore }