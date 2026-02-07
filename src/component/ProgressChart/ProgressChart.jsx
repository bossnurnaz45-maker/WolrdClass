import './ProgressChart.css'
import { useMemo } from 'react'
import { getWorkoutColor } from '../../utils/workoutData'

function ProgressChart({ stats }) {
    const chartData = useMemo(() => {
        const workoutsByType = stats?.workouts_by_type || stats?.workoutsByType || {}
        if (!stats || Object.keys(workoutsByType).length === 0) {
            return { segments: [], total: 0 }
        }

        const workouts = Object.entries(workoutsByType)
        const total = workouts.reduce((sum, [, count]) => sum + count, 0)

        if (total === 0) {
            return { segments: [], total: 0 }
        }

        let currentOffset = 0
        const segments = workouts.map(([workoutName, count]) => {
            const percentage = (count / total) * 100
            const segment = {
                workoutName,
                count,
                percentage: Math.round(percentage),
                offset: currentOffset,
                color: getWorkoutColor(workoutName)
            }
            currentOffset += percentage
            return segment
        })

        return { segments, total }
    }, [stats])

    const circumference = 2 * Math.PI * 70
    const centerX = 80
    const centerY = 80
    const radius = 70

    return (
        <div className="progress-chart">
            <div className="progress-chart__container">
                <svg className="progress-chart__svg" viewBox="0 0 160 160">
                    <circle
                        className="progress-chart__background"
                        cx={centerX}
                        cy={centerY}
                        r={radius}
                        fill="none"
                        stroke="#e0e0e0"
                        strokeWidth="20"
                    />
                    {chartData.segments.map((segment, index) => {
                        const strokeDasharray = (segment.percentage / 100) * circumference
                        const strokeDashoffset = circumference - (segment.offset / 100) * circumference
                        
                        return (
                            <circle
                                key={segment.workoutName}
                                className="progress-chart__segment"
                                cx={centerX}
                                cy={centerY}
                                r={radius}
                                fill="none"
                                stroke={segment.color}
                                strokeWidth="20"
                                strokeDasharray={circumference}
                                strokeDashoffset={strokeDashoffset}
                                strokeLinecap="round"
                                transform={`rotate(-90 ${centerX} ${centerY})`}
                                style={{
                                    transition: 'all 0.5s ease',
                                    opacity: segment.percentage > 0 ? 1 : 0
                                }}
                            />
                        )
                    })}
                </svg>
                <div className="progress-chart__center">
                    <div className="progress-chart__total">{chartData.total}</div>
                    <div className="progress-chart__label">Всего тренировок</div>
                </div>
            </div>

            {chartData.segments.length > 0 && (
                <div className="progress-chart__legend">
                    {chartData.segments.map(segment => (
                        <div key={segment.workoutName} className="progress-chart__legend-item">
                            <div
                                className="progress-chart__legend-color"
                                style={{ backgroundColor: segment.color }}
                            />
                            <div className="progress-chart__legend-content">
                                <span className="progress-chart__legend-label">{segment.workoutName}</span>
                                <span className="progress-chart__legend-value">{segment.percentage}%</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {chartData.total === 0 && (
                <div className="progress-chart__empty">
                    <p>Нет данных о тренировках</p>
                </div>
            )}
        </div>
    )
}

export default ProgressChart

