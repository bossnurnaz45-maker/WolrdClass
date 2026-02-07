require('dotenv').config();
const pool = require('../config/database');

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
};

const workouts = [
    { name: 'YOGA', day: 'monday', time: '08:00', duration: 60, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    { name: 'MAKE BODY', day: 'monday', time: '08:00', duration: 60, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP2' },
    { name: 'BODYBALANCE', day: 'monday', time: '10:00', duration: 55, trainer: 'Olivia', maxParticipants: 18, currentParticipants: 0, studio: 'GP1' },
    { name: 'ZUMBA', day: 'monday', time: '11:00', duration: 60, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    { name: 'BODYPUMP', day: 'monday', time: '19:00', duration: 50, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
    { name: 'RPM', day: 'monday', time: '19:00', duration: 60, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
    { name: 'YOGA', day: 'monday', time: '20:00', duration: 45, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    { name: 'YOGA', day: 'monday', time: '20:10', duration: 60, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP2' },
    
    { name: 'PILATES MAT', day: 'tuesday', time: '08:00', duration: 55, trainer: 'Olivia', maxParticipants: 18, currentParticipants: 0, studio: 'GP1' },
    { name: 'RPM', day: 'tuesday', time: '09:00', duration: 45, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
    { name: 'CORE', day: 'tuesday', time: '09:00', duration: 45, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP1' },
    { name: 'STRENGTH DEVELOPMENT', day: 'tuesday', time: '13:00', duration: 45, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
    { name: 'BODYBALANCE', day: 'tuesday', time: '19:00', duration: 45, trainer: 'Olivia', maxParticipants: 18, currentParticipants: 0, studio: 'GP1' },
    { name: 'HIGH HEELS', day: 'tuesday', time: '19:00', duration: 60, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP2' },
    { name: 'RPM', day: 'tuesday', time: '20:00', duration: 55, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
    { name: 'HIGH HEELS', day: 'tuesday', time: '20:00', duration: 45, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    
    { name: 'YOGA', day: 'wednesday', time: '08:00', duration: 60, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    { name: 'L. A. B.', day: 'wednesday', time: '08:00', duration: 60, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP2' },
    { name: 'TOTAL STRETCH', day: 'wednesday', time: '10:00', duration: 55, trainer: 'Olivia', maxParticipants: 25, currentParticipants: 0, studio: 'GP1' },
    { name: 'BACHATA LADY STYLE', day: 'wednesday', time: '11:00', duration: 55, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    { name: 'BODYPUMP', day: 'wednesday', time: '12:00', duration: 55, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
    { name: 'ZUMBA', day: 'wednesday', time: '19:00', duration: 60, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    { name: 'RPM', day: 'wednesday', time: '19:00', duration: 50, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
    { name: 'HIGH HEELS', day: 'wednesday', time: '20:00', duration: 45, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    { name: 'YOGA', day: 'wednesday', time: '20:10', duration: 55, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    { name: 'YOGA', day: 'wednesday', time: '20:10', duration: 60, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP2' },
    
    { name: 'MOBILITY', day: 'thursday', time: '09:00', duration: 55, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP1' },
    { name: 'BODYPUMP', day: 'thursday', time: '09:00', duration: 55, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP2' },
    { name: 'MAKE BODY', day: 'thursday', time: '10:00', duration: 60, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP1' },
    { name: 'BODYCOMBAT', day: 'thursday', time: '13:00', duration: 55, trainer: 'Ethan', maxParticipants: 15, currentParticipants: 0, studio: 'GP1' },
    { name: 'PILATES MAT', day: 'thursday', time: '19:00', duration: 60, trainer: 'Olivia', maxParticipants: 18, currentParticipants: 0, studio: 'GP1' },
    { name: 'RPM', day: 'thursday', time: '20:10', duration: 45, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
    { name: 'HIGH HEELS', day: 'thursday', time: '20:10', duration: 45, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    { name: 'HIGH HEELS', day: 'thursday', time: '20:10', duration: 55, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP2' },
    
    { name: 'YOGA', day: 'friday', time: '08:00', duration: 60, trainer: 'Olivia', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    { name: 'RPM', day: 'friday', time: '09:00', duration: 45, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
    { name: 'STRENGTH DEVELOPMENT', day: 'friday', time: '09:00', duration: 45, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
    { name: 'MOBILITY', day: 'friday', time: '10:00', duration: 45, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP1' },
    { name: 'BACHATA LADY STYLE', day: 'friday', time: '11:00', duration: 55, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    { name: 'BODYPUMP', day: 'friday', time: '12:00', duration: 55, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
    { name: 'HIGH HEELS', day: 'friday', time: '19:00', duration: 60, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    
    { name: 'WORLD CLASS RUNNERS', day: 'saturday', time: '09:00', duration: 60, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    { name: 'STEP FT', day: 'saturday', time: '09:00', duration: 45, trainer: 'Mason', maxParticipants: 15, currentParticipants: 0, studio: 'GP2' },
    { name: 'ZUMBA', day: 'saturday', time: '12:00', duration: 45, trainer: 'Noah', maxParticipants: 20, currentParticipants: 0, studio: 'GP1' },
    { name: 'RPM', day: 'saturday', time: '13:00', duration: 50, trainer: 'Ethan', maxParticipants: 20, currentParticipants: 0, studio: 'CYCLE' },
    { name: 'BODYBALANCE', day: 'saturday', time: '13:00', duration: 45, trainer: 'Olivia', maxParticipants: 18, currentParticipants: 0, studio: 'GP1' },
    { name: 'BODYPUMP', day: 'saturday', time: '14:00', duration: 60, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
    
    { name: 'BODYPUMP', day: 'sunday', time: '12:00', duration: 60, trainer: 'Logan', maxParticipants: 12, currentParticipants: 0, studio: 'GP1' },
    { name: 'BODYCOMBAT', day: 'sunday', time: '13:10', duration: 60, trainer: 'Ethan', maxParticipants: 15, currentParticipants: 0, studio: 'GP1' },
    { name: 'TOTAL STRETCH', day: 'sunday', time: '14:10', duration: 55, trainer: 'Olivia', maxParticipants: 25, currentParticipants: 0, studio: 'GP1' }
];

async function seedWorkouts() {
    try {
        console.log('Начинаем заполнение базы данных тренировками...');
        
        for (const workout of workouts) {
            const description = WORKOUT_DESCRIPTIONS[workout.name] || '';
            
            await pool.query(
                `INSERT INTO workouts (name, day, time, duration, trainer, max_participants, current_participants, studio, description)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
                 ON CONFLICT DO NOTHING`,
                [
                    workout.name,
                    workout.day,
                    workout.time,
                    workout.duration,
                    workout.trainer,
                    workout.maxParticipants,
                    workout.currentParticipants,
                    workout.studio,
                    description
                ]
            );
        }
        
        console.log(`Успешно добавлено ${workouts.length} тренировок в базу данных!`);
        process.exit(0);
    } catch (error) {
        console.error('Ошибка при заполнении базы данных:', error);
        process.exit(1);
    }
}

seedWorkouts();