import './StatsChart.css'
import { useMemo } from 'react'
import { DAYS_OF_WEEK, getWorkoutColor } from '../../utils/workoutData'

function StatsChart({ bookings }) {
    const chartData = useMemo(() => {
        const data = DAYS_OF_WEEK.map(day => ({
            day: day.key,
            label: day.short,
            workouts: {}
        }))

        bookings.forEach(booking => {
            if (booking.name && booking.status === 'active') {
                const workoutDate = new Date(booking.date)
                const dayIndex = workoutDate.getDay() === 0 ? 6 : workoutDate.getDay() - 1
                const dayKey = DAYS_OF_WEEK[dayIndex]?.key
                
                if (dayKey) {
                    const dayData = data.find(d => d.day === dayKey)
                    if (dayData) {
                        const workoutName = booking.name
                        dayData.workouts[workoutName] = (dayData.workouts[workoutName] || 0) + 1
                    }
                }
            }
        })

        const allWorkoutTypes = new Set()
        bookings.forEach(booking => {
            if (booking.name) {
                allWorkoutTypes.add(booking.name)
            }
        })

        const maxValue = Math.max(
            ...data.map(day => Object.values(day.workouts).reduce((sum, count) => sum + count, 0)),
            1
        )

        return { data, workoutTypes: Array.from(allWorkoutTypes), maxValue }
    }, [bookings])

    const getBarHeight = (value, maxValue) => {
        return maxValue > 0 ? (value / maxValue) * 100 : 0
    }

    const getStackedBars = (dayData) => {
        const workoutTypes = chartData.workoutTypes
        const bars = []
        let currentY = 0

        workoutTypes.forEach(workoutName => {
            const count = dayData.workouts[workoutName] || 0
            if (count > 0) {
                const height = getBarHeight(count, chartData.maxValue)
                bars.push({
                    workoutName,
                    count,
                    height,
                    y: currentY
                })
                currentY += height
            }
        })

        return bars
    }

    return (
        <div className="stats-chart">
            <div className="stats-chart__container">
                <div className="stats-chart__bars">
                    {chartData.data.map((dayData, index) => {
                        const total = Object.values(dayData.workouts).reduce((sum, count) => sum + count, 0)
                        const stackedBars = getStackedBars(dayData)
                        
                        return (
                            <div key={dayData.day} className="stats-chart__bar-group">
                                <div className="stats-chart__bar-container">
                                    {stackedBars.length > 0 ? (
                                        stackedBars.map((bar, barIndex) => (
                                            <div
                                                key={`${dayData.day}-${barIndex}`}
                                                className="stats-chart__bar-segment"
                                                style={{
                                                    height: `${bar.height}%`,
                                                    backgroundColor: getWorkoutColor(bar.workoutName),
                                                    bottom: `${bar.y}%`
                                                }}
                                                title={`${bar.workoutName}: ${bar.count}`}
                                            />
                                        ))
                                    ) : (
                                        <div className="stats-chart__bar-empty" />
                                    )}
                                </div>
                                <div className="stats-chart__bar-label">{dayData.label}</div>
                                {total > 0 && (
                                    <div className="stats-chart__bar-value">{total}</div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>

            {chartData.workoutTypes.length > 0 && (
                <div className="stats-chart__legend">
                    {chartData.workoutTypes.map(workoutName => (
                        <div key={workoutName} className="stats-chart__legend-item">
                            <div
                                className="stats-chart__legend-color"
                                style={{ backgroundColor: getWorkoutColor(workoutName) }}
                            />
                            <span className="stats-chart__legend-label">{workoutName}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default StatsChart

