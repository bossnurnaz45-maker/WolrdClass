export const STUDIOS = {
    GP1: { name: 'Студия ГП1', color: '#E8E8E8' },
    GP2: { name: 'Студия ГП2', color: '#D0D0D0' },
    CYCLE: { name: 'Студия Сайкл', color: '#C8E6C9' }
}

const WORKOUT_DESCRIPTIONS = {
    'YOGA': 'Йога - это древняя практика, объединяющая физические упражнения, дыхательные техники и медитацию. Помогает улучшить гибкость, силу, баланс и общее самочувствие.',
    'PILATES MAT': 'Pilates - система упражнений для укрепления мышц кора, улучшения осанки и гибкости. Фокусируется на контроле, точности и плавности движений.',
    'MAKE BODY': 'Make Body - функциональная тренировка для развития силы и выносливости всего тела. Включает упражнения с собственным весом и оборудованием.',
    'RPM': 'RPM - высокоинтенсивная кардио-тренировка на велотренажерах. Развивает выносливость и способствует эффективному сжиганию калорий.',
    'L. A. B.': 'L.A.B. - тренировка для развития силы и функциональности. Включает работу с различным оборудованием.',
    'BODYPUMP': 'BodyPump - силовая тренировка с отягощениями под музыку. Развивает силу, выносливость и способствует формированию мышечного тонуса.',
    'BODYBALANCE': 'BodyBalance - комбинация йоги, тай-чи и пилатеса. Улучшает гибкость, силу, баланс и способствует расслаблению.',
    'CORE': 'Core - тренировка для укрепления мышц кора. Фокусируется на развитии силы и стабильности центра тела.',
    'TOTAL STRETCH': 'Total Stretch - комплекс упражнений для растяжки всех групп мышц. Улучшает гибкость, снимает напряжение и способствует восстановлению.',
    'ZUMBA': 'Zumba - танцевальная фитнес-программа под латинскую музыку. Отличная кардио-тренировка, которая заряжает энергией и позитивом.',
    'STRENGTH DEVELOPMENT': 'Strength Development - силовая тренировка для развития мышечной силы и массы. Включает работу со свободными весами.',
    'BACHATA LADY STYLE': 'Bachata Lady Style - танцевальная программа в стиле бачата. Развивает пластику, координацию и грацию движений.',
    'BODYCOMBAT': 'BodyCombat - высокоинтенсивная тренировка, основанная на боевых искусствах. Развивает выносливость, координацию и силу.',
    'WORLD CLASS RUNNERS': 'World Class Runners - тренировка для бегунов. Включает упражнения на развитие выносливости, техники бега и силы.',
    'STEP FT': 'Step FT - тренировка на степ-платформе. Развивает координацию, выносливость и способствует сжиганию калорий.',
    'HIGH HEELS': 'High Heels - танцевальная программа в туфлях на каблуках. Развивает грацию, пластику и уверенность в себе.',
    'MOBILITY': 'Mobility - тренировка для улучшения подвижности суставов и гибкости. Помогает предотвратить травмы и улучшить качество движений.'
}

export const initializeWorkouts = () => {
    const existingWorkouts = localStorage.getItem('workouts')
    if (existingWorkouts) {
        return JSON.parse(existingWorkouts)
    }

    const workouts = [
        { id: '1', name: 'YOGA', day: 'monday', time: '08:00', duration: 60, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        { id: '2', name: 'MAKE BODY', day: 'monday', time: '08:00', duration: 60, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP2' },
        { id: '3', name: 'BODYBALANCE', day: 'monday', time: '10:00', duration: 55, trainer: 'Olivia', maxParticipants: 18, currentParticipants: 0, studio: 'GP1' },
        { id: '4', name: 'ZUMBA', day: 'monday', time: '11:00', duration: 60, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        { id: '5', name: 'BODYPUMP', day: 'monday', time: '19:00', duration: 50, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
        { id: '6', name: 'RPM', day: 'monday', time: '19:00', duration: 60, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
        { id: '7', name: 'YOGA', day: 'monday', time: '20:00', duration: 45, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        { id: '8', name: 'YOGA', day: 'monday', time: '20:10', duration: 60, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP2' },
        
        { id: '9', name: 'PILATES MAT', day: 'tuesday', time: '08:00', duration: 55, trainer: 'Olivia', maxParticipants: 18, currentParticipants: 0, studio: 'GP1' },
        { id: '10', name: 'RPM', day: 'tuesday', time: '09:00', duration: 45, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
        { id: '11', name: 'CORE', day: 'tuesday', time: '09:00', duration: 45, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP1' },
        { id: '12', name: 'STRENGTH DEVELOPMENT', day: 'tuesday', time: '13:00', duration: 45, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
        { id: '13', name: 'BODYBALANCE', day: 'tuesday', time: '19:00', duration: 45, trainer: 'Olivia', maxParticipants: 18, currentParticipants: 0, studio: 'GP1' },
        { id: '14', name: 'HIGH HEELS', day: 'tuesday', time: '19:00', duration: 60, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP2' },
        { id: '15', name: 'RPM', day: 'tuesday', time: '20:00', duration: 55, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
        { id: '16', name: 'HIGH HEELS', day: 'tuesday', time: '20:00', duration: 45, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        
        { id: '17', name: 'YOGA', day: 'wednesday', time: '08:00', duration: 60, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        { id: '18', name: 'L. A. B.', day: 'wednesday', time: '08:00', duration: 60, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP2' },
        { id: '19', name: 'TOTAL STRETCH', day: 'wednesday', time: '10:00', duration: 55, trainer: 'Olivia', maxParticipants: 25, currentParticipants: 0, studio: 'GP1' },
        { id: '20', name: 'BACHATA LADY STYLE', day: 'wednesday', time: '11:00', duration: 55, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        { id: '21', name: 'BODYPUMP', day: 'wednesday', time: '12:00', duration: 55, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
        { id: '22', name: 'ZUMBA', day: 'wednesday', time: '19:00', duration: 60, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        { id: '23', name: 'RPM', day: 'wednesday', time: '19:00', duration: 50, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
        { id: '24', name: 'HIGH HEELS', day: 'wednesday', time: '20:00', duration: 45, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        { id: '25', name: 'YOGA', day: 'wednesday', time: '20:10', duration: 55, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        { id: '26', name: 'YOGA', day: 'wednesday', time: '20:10', duration: 60, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP2' },
        
        { id: '27', name: 'MOBILITY', day: 'thursday', time: '09:00', duration: 55, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP1' },
        { id: '28', name: 'BODYPUMP', day: 'thursday', time: '09:00', duration: 55, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP2' },
        { id: '29', name: 'MAKE BODY', day: 'thursday', time: '10:00', duration: 60, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP1' },
        { id: '30', name: 'BODYCOMBAT', day: 'thursday', time: '13:00', duration: 55, trainer: 'Ethan', maxParticipants: 15, currentParticipants: 0, studio: 'GP1' },
        { id: '31', name: 'PILATES MAT', day: 'thursday', time: '19:00', duration: 60, trainer: 'Olivia', maxParticipants: 18, currentParticipants: 0, studio: 'GP1' },
        { id: '32', name: 'RPM', day: 'thursday', time: '20:10', duration: 45, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
        { id: '33', name: 'HIGH HEELS', day: 'thursday', time: '20:10', duration: 45, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        { id: '34', name: 'HIGH HEELS', day: 'thursday', time: '20:10', duration: 55, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP2' },
        
        { id: '35', name: 'YOGA', day: 'friday', time: '08:00', duration: 60, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        { id: '36', name: 'RPM', day: 'friday', time: '09:00', duration: 45, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
        { id: '37', name: 'STRENGTH DEVELOPMENT', day: 'friday', time: '09:00', duration: 45, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
        { id: '38', name: 'MOBILITY', day: 'friday', time: '10:00', duration: 45, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP1' },
        { id: '39', name: 'BACHATA LADY STYLE', day: 'friday', time: '11:00', duration: 55, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        { id: '40', name: 'BODYPUMP', day: 'friday', time: '12:00', duration: 55, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
        { id: '41', name: 'HIGH HEELS', day: 'friday', time: '19:00', duration: 60, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        
        { id: '42', name: 'WORLD CLASS RUNNERS', day: 'saturday', time: '09:00', duration: 60, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        { id: '43', name: 'STEP FT', day: 'saturday', time: '09:00', duration: 45, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP2' },
        { id: '44', name: 'ZUMBA', day: 'saturday', time: '12:00', duration: 45, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
        { id: '45', name: 'RPM', day: 'saturday', time: '13:00', duration: 50, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
        { id: '46', name: 'BODYBALANCE', day: 'saturday', time: '13:00', duration: 45, trainer: 'Olivia', maxParticipants: 18, currentParticipants: 0, studio: 'GP1' },
        { id: '47', name: 'BODYPUMP', day: 'saturday', time: '14:00', duration: 60, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
        
        { id: '48', name: 'BODYPUMP', day: 'sunday', time: '12:00', duration: 60, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
        { id: '49', name: 'BODYCOMBAT', day: 'sunday', time: '13:10', duration: 60, trainer: 'Ethan', maxParticipants: 15, currentParticipants: 0, studio: 'GP1' },
        { id: '50', name: 'TOTAL STRETCH', day: 'sunday', time: '14:10', duration: 55, trainer: 'Olivia', maxParticipants: 25, currentParticipants: 0, studio: 'GP1' }
    ]

    localStorage.setItem('workouts', JSON.stringify(workouts))
    return workouts
}

export const getWorkoutDescription = (workoutName) => {
    return WORKOUT_DESCRIPTIONS[workoutName] || 'Описание тренировки'
}

export const getWorkoutColor = (workoutName) => {
    const colors = {
        'YOGA': '#4A90E2',
        'PILATES MAT': '#9B59B6',
        'MAKE BODY': '#F39C12',
        'RPM': '#1ABC9C',
        'L. A. B.': '#3498DB',
        'BODYPUMP': '#E94B3C',
        'BODYBALANCE': '#27AE60',
        'CORE': '#E67E22',
        'TOTAL STRETCH': '#1ABC9C',
        'ZUMBA': '#E74C3C',
        'STRENGTH DEVELOPMENT': '#3498DB',
        'BACHATA LADY STYLE': '#9B59B6',
        'BODYCOMBAT': '#E94B3C',
        'WORLD CLASS RUNNERS': '#3498DB',
        'STEP FT': '#F39C12',
        'HIGH HEELS': '#E91E63',
        'MOBILITY': '#16A085'
    }
    return colors[workoutName] || '#4A90E2'
}

export const getStudioColor = (studioKey) => {
    return STUDIOS[studioKey] ? STUDIOS[studioKey].color : '#FFFFFF'
}

export const getStudioName = (studioKey) => {
    return STUDIOS[studioKey] ? STUDIOS[studioKey].name : studioKey
}

export const getAllWorkouts = () => {
    const workouts = localStorage.getItem('workouts')
    return workouts ? JSON.parse(workouts) : initializeWorkouts()
}

export const getWorkoutsByDay = (day) => {
    const workouts = getAllWorkouts()
    return workouts.filter(workout => workout.day === day)
}

export const getWorkoutById = (id) => {
    const workouts = getAllWorkouts()
    return workouts.find(workout => workout.id === id)
}

export const createBooking = (userId, workoutId, date) => {
    const bookings = getBookings()
    const workout = getWorkoutById(workoutId)
    
    if (!workout) {
        return { success: false, message: 'Тренировка не найдена' }
    }

    if (workout.currentParticipants >= workout.maxParticipants) {
        return { success: false, message: 'Нет свободных мест' }
    }

    const existingBooking = bookings.find(
        b => b.userId === userId && 
        b.workoutId === workoutId && 
        b.date === date && 
        b.status === 'active'
    )

    if (existingBooking) {
        return { success: false, message: 'Вы уже забронировали эту тренировку' }
    }

    const newBooking = {
        id: Date.now().toString(),
        userId,
        workoutId,
        date,
        status: 'active',
        createdAt: new Date().toISOString()
    }

    bookings.push(newBooking)
    workout.currentParticipants += 1
    
    const allWorkouts = getAllWorkouts()
    const updatedWorkouts = allWorkouts.map(w => w.id === workoutId ? workout : w)
    localStorage.setItem('workouts', JSON.stringify(updatedWorkouts))
    localStorage.setItem('bookings', JSON.stringify(bookings))

    createWorkoutReminderNotification(userId, newBooking.id, workout, date)

    return { success: true, booking: newBooking }
}

export const cancelBooking = (bookingId, userId) => {
    const bookings = getBookings()
    const booking = bookings.find(b => b.id === bookingId && b.userId === userId)

    if (!booking || booking.status !== 'active') {
        return { success: false, message: 'Бронирование не найдено' }
    }

    booking.status = 'cancelled'
    
    const workout = getWorkoutById(booking.workoutId)
    if (workout) {
        workout.currentParticipants = Math.max(0, workout.currentParticipants - 1)
        const allWorkouts = getAllWorkouts()
        const updatedWorkouts = allWorkouts.map(w => w.id === workout.id ? workout : w)
        localStorage.setItem('workouts', JSON.stringify(updatedWorkouts))
    }

    localStorage.setItem('bookings', JSON.stringify(bookings))
    removeNotificationByBookingId(bookingId)

    return { success: true }
}

export const getBookings = () => {
    const bookings = localStorage.getItem('bookings')
    return bookings ? JSON.parse(bookings) : []
}

export const getUserBookings = (userId) => {
    const bookings = getBookings()
    return bookings.filter(b => b.userId === userId && b.status === 'active')
}

export const getUserStats = (userId) => {
    const stats = localStorage.getItem('userStats')
    const allStats = stats ? JSON.parse(stats) : []
    const userStat = allStats.find(s => s.userId === userId)
    
    if (!userStat) {
        return {
            userId,
            totalVisits: 0,
            workoutsByType: {},
            lastVisit: null
        }
    }
    
    return userStat
}

export const updateUserStats = (userId, workoutName) => {
    const stats = localStorage.getItem('userStats')
    const allStats = stats ? JSON.parse(stats) : []
    let userStat = allStats.find(s => s.userId === userId)
    
    if (!userStat) {
        userStat = {
            userId,
            totalVisits: 0,
            workoutsByType: {},
            lastVisit: null
        }
        allStats.push(userStat)
    }
    
    userStat.totalVisits += 1
    userStat.workoutsByType[workoutName] = (userStat.workoutsByType[workoutName] || 0) + 1
    userStat.lastVisit = new Date().toISOString()
    
    localStorage.setItem('userStats', JSON.stringify(allStats))
}

export const getNotifications = (userId) => {
    const notifications = localStorage.getItem('notifications')
    const allNotifications = notifications ? JSON.parse(notifications) : []
    return allNotifications.filter(n => n.userId === userId && !n.read).sort((a, b) => new Date(a.date) - new Date(b.date))
}

export const createWorkoutReminderNotification = (userId, bookingId, workout, workoutDate) => {
    const notifications = localStorage.getItem('notifications')
    const allNotifications = notifications ? JSON.parse(notifications) : []
    
    const workoutDateTime = new Date(workoutDate)
    const reminderTime = new Date(workoutDateTime.getTime() - 60 * 60 * 1000)
    
    if (reminderTime > new Date()) {
        const notification = {
            id: `reminder_${bookingId}_${Date.now()}`,
            userId,
            bookingId,
            type: 'workout_reminder',
            message: `Напоминание: тренировка "${workout.name}" начнется через 1 час в ${workout.time}`,
            date: reminderTime.toISOString(),
            read: false
        }
        
        allNotifications.push(notification)
        localStorage.setItem('notifications', JSON.stringify(allNotifications))
    }
}

export const createMembershipExpiryNotification = (userId, expiryDate) => {
    const notifications = localStorage.getItem('notifications')
    const allNotifications = notifications ? JSON.parse(notifications) : []
    
    const expiry = new Date(expiryDate)
    const reminderDate = new Date(expiry.getTime() - 5 * 24 * 60 * 60 * 1000)
    
    if (reminderDate > new Date()) {
        const existingNotification = allNotifications.find(
            n => n.userId === userId && 
            n.type === 'membership_expiry' && 
            !n.read
        )
        
        if (!existingNotification) {
            const notification = {
                id: `membership_${userId}_${Date.now()}`,
                userId,
                type: 'membership_expiry',
                message: `Ваш абонемент закончится через 5 дней`,
                date: reminderDate.toISOString(),
                read: false
            }
            
            allNotifications.push(notification)
            localStorage.setItem('notifications', JSON.stringify(allNotifications))
        }
    }
}

export const removeNotificationByBookingId = (bookingId) => {
    const notifications = localStorage.getItem('notifications')
    const allNotifications = notifications ? JSON.parse(notifications) : []
    const filtered = allNotifications.filter(n => n.bookingId !== bookingId)
    localStorage.setItem('notifications', JSON.stringify(filtered))
}

export const markNotificationAsRead = (notificationId) => {
    const notifications = localStorage.getItem('notifications')
    const allNotifications = notifications ? JSON.parse(notifications) : []
    const notification = allNotifications.find(n => n.id === notificationId)
    
    if (notification) {
        notification.read = true
        localStorage.setItem('notifications', JSON.stringify(allNotifications))
    }
}

export const checkAndCreateNotifications = () => {
    const bookings = getBookings()
    const now = new Date()
    
    bookings.forEach(booking => {
        if (booking.status === 'active') {
            const workout = getWorkoutById(booking.workoutId)
            if (workout) {
                const workoutDate = new Date(booking.date)
                const reminderTime = new Date(workoutDate.getTime() - 60 * 60 * 1000)
                
                if (reminderTime <= now && reminderTime > new Date(now.getTime() - 5 * 60 * 1000)) {
                    const notifications = getNotifications(booking.userId)
                    const existingReminder = notifications.find(
                        n => n.bookingId === booking.id && n.type === 'workout_reminder'
                    )
                    
                    if (!existingReminder) {
                        createWorkoutReminderNotification(booking.userId, booking.id, workout, booking.date)
                    }
                }

                if (workoutDate < now) {
                    booking.status = 'completed'
                    updateUserStats(booking.userId, workout.name)
                    const allBookings = getBookings()
                    const updatedBookings = allBookings.map(b => b.id === booking.id ? booking : b)
                    localStorage.setItem('bookings', JSON.stringify(updatedBookings))
                }
            }
        }
    })
}

export const DAYS_OF_WEEK = [
    { key: 'monday', label: 'Понедельник', short: 'Пн' },
    { key: 'tuesday', label: 'Вторник', short: 'Вт' },
    { key: 'wednesday', label: 'Среда', short: 'Ср' },
    { key: 'thursday', label: 'Четверг', short: 'Чт' },
    { key: 'friday', label: 'Пятница', short: 'Пт' },
    { key: 'saturday', label: 'Суббота', short: 'Сб' },
    { key: 'sunday', label: 'Воскресенье', short: 'Вс' }
]

