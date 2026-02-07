# Redux Toolkit Store Structure

## Структура папок

```
src/store/
├── store.js              # Главный store конфигурация
├── hooks.js              # Типизированные хуки для использования в компонентах
└── slices/
    ├── authSlice.js      # Управление авторизацией (user, token, login, register, logout)
    ├── bookingsSlice.js  # Управление бронированиями (fetch, create, cancel)
    └── workoutsSlice.js  # Управление тренировками (fetch)
```

## Использование в компонентах

### 1. Импорт хуков
```javascript
import { useAppDispatch, useAppSelector } from '../../store/hooks'
```

### 2. Доступ к состоянию
```javascript
const user = useAppSelector((state) => state.auth.user)
const bookings = useAppSelector((state) => state.bookings.bookings)
const workouts = useAppSelector((state) => state.workouts.workouts)
```

### 3. Вызов действий (actions)
```javascript
const dispatch = useAppDispatch()

// Авторизация
dispatch(loginUser({ email, password }))
dispatch(registerUser({ email, password }))
dispatch(logout())

// Бронирования
dispatch(fetchBookings())
dispatch(createBooking({ workoutId, date }))
dispatch(cancelBooking(bookingId))

// Тренировки
dispatch(fetchWorkouts())
```

## Доступные Slices

### authSlice
- **Состояние**: `user`, `token`, `loading`, `error`
- **Actions**: `loginUser`, `registerUser`, `logout`, `setUser`, `clearError`

### bookingsSlice
- **Состояние**: `bookings[]`, `loading`, `error`
- **Actions**: `fetchBookings`, `createBooking`, `cancelBooking`, `clearBookingsError`

### workoutsSlice
- **Состояние**: `workouts[]`, `loading`, `error`
- **Actions**: `fetchWorkouts`, `clearWorkoutsError`

## Примеры использования

### Login компонент
```javascript
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { loginUser } from '../../store/slices/authSlice'

const dispatch = useAppDispatch()
const { loading, error } = useAppSelector((state) => state.auth)

const handleSubmit = async (e) => {
  e.preventDefault()
  const result = await dispatch(loginUser({ email, password }))
  if (loginUser.fulfilled.match(result)) {
    navigate('/dashboard')
  }
}
```

### PersonalCabinet компонент
```javascript
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { fetchBookings } from '../../store/slices/bookingsSlice'
import { logout } from '../../store/slices/authSlice'

const dispatch = useAppDispatch()
const bookings = useAppSelector((state) => state.bookings.bookings)
const user = useAppSelector((state) => state.auth.user)

useEffect(() => {
  dispatch(fetchBookings())
}, [dispatch])

const handleLogout = () => {
  dispatch(logout())
  navigate('/login')
}
```

