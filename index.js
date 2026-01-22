/* ============================================
   HỆ MẶT TRỜI 3D - MAIN JAVASCRIPT
   ============================================ */

// ============================================
// DỮ LIỆU CÁC HÀNH TINH
// ============================================
const PLANETS_DATA = {
    sun: {
        name: 'Mặt Trời',
        emoji: '☀️',
        size: '1,392,700 km',
        distance: '0 km (Trung tâm)',
        temp: '5,500°C (bề mặt)',
        funFact: 'Mặt Trời chiếm 99.86% khối lượng của toàn bộ hệ Mặt Trời! Nó là một ngôi sao khổng lồ, mỗi giây đốt cháy 600 triệu tấn hydrogen.',
        color: 0xffcc00,
        radius: 5,
        orbitRadius: 0,
        orbitSpeed: 0,
        rotationSpeed: 0.001
    },
    mercury: {
        name: 'Thủy Tinh',
        emoji: '☿️',
        size: '4,879 km',
        distance: '58 triệu km',
        temp: '-180°C đến 430°C',
        funFact: 'Thủy Tinh là hành tinh nhỏ nhất và gần Mặt Trời nhất. Một ngày trên Thủy Tinh bằng 59 ngày Trái Đất!',
        color: 0xb0b0b0,
        radius: 0.8,
        orbitRadius: 10,
        orbitSpeed: 0.04,
        rotationSpeed: 0.004
    },
    venus: {
        name: 'Kim Tinh',
        emoji: '♀️',
        size: '12,104 km',
        distance: '108 triệu km',
        temp: '465°C (nóng nhất!)',
        funFact: 'Kim Tinh còn gọi là "Sao Mai" hoặc "Sao Hôm". Đây là hành tinh duy nhất quay ngược chiều so với các hành tinh khác!',
        color: 0xe6c35c,
        radius: 1.2,
        orbitRadius: 14,
        orbitSpeed: 0.03,
        rotationSpeed: 0.002
    },
    earth: {
        name: 'Trái Đất',
        emoji: '🌍',
        size: '12,742 km',
        distance: '150 triệu km',
        temp: '15°C (trung bình)',
        funFact: 'Trái Đất là ngôi nhà của chúng ta! Đây là hành tinh duy nhất có nước ở dạng lỏng và có sự sống mà ta biết. 71% bề mặt là nước.',
        color: 0x4a90d9,
        radius: 1.3,
        orbitRadius: 18,
        orbitSpeed: 0.025,
        rotationSpeed: 0.01
    },
    mars: {
        name: 'Hỏa Tinh',
        emoji: '♂️',
        size: '6,779 km',
        distance: '228 triệu km',
        temp: '-60°C (trung bình)',
        funFact: 'Hỏa Tinh còn gọi là "Hành tinh Đỏ" vì bề mặt chứa nhiều oxit sắt. Núi Olympus trên Hỏa Tinh cao gấp 3 lần đỉnh Everest!',
        color: 0xd14b28,
        radius: 1.0,
        orbitRadius: 23,
        orbitSpeed: 0.02,
        rotationSpeed: 0.009
    },
    jupiter: {
        name: 'Mộc Tinh',
        emoji: '♃',
        size: '139,820 km',
        distance: '778 triệu km',
        temp: '-110°C',
        funFact: 'Mộc Tinh là hành tinh lớn nhất, có thể chứa hơn 1,300 Trái Đất bên trong! Vết Đỏ Lớn là cơn bão đã kéo dài hơn 400 năm.',
        color: 0xc9a25c,
        radius: 2.8,
        orbitRadius: 32,
        orbitSpeed: 0.012,
        rotationSpeed: 0.02
    },
    saturn: {
        name: 'Thổ Tinh',
        emoji: '🪐',
        size: '116,460 km',
        distance: '1.4 tỷ km',
        temp: '-140°C',
        funFact: 'Thổ Tinh nổi tiếng với vành đai tuyệt đẹp làm từ băng và đá. Nếu có bể bơi đủ lớn, Thổ Tinh sẽ nổi vì mật độ thấp hơn nước!',
        color: 0xd4a574,
        radius: 2.4,
        orbitRadius: 40,
        orbitSpeed: 0.009,
        rotationSpeed: 0.018,
        hasRings: true
    },
    uranus: {
        name: 'Thiên Vương Tinh',
        emoji: '⛢',
        size: '50,724 km',
        distance: '2.9 tỷ km',
        temp: '-195°C',
        funFact: 'Thiên Vương Tinh nghiêng 98 độ, gần như "nằm ngang" khi quay! Đây là hành tinh duy nhất quay theo kiểu này.',
        color: 0x72c5d0,
        radius: 1.8,
        orbitRadius: 48,
        orbitSpeed: 0.006,
        rotationSpeed: 0.015
    },
    neptune: {
        name: 'Hải Vương Tinh',
        emoji: '♆',
        size: '49,244 km',
        distance: '4.5 tỷ km',
        temp: '-200°C',
        funFact: 'Hải Vương Tinh là hành tinh xa nhất và có gió mạnh nhất - lên đến 2,100 km/h! Một năm ở đây bằng 165 năm Trái Đất.',
        color: 0x4969a1,
        radius: 1.7,
        orbitRadius: 55,
        orbitSpeed: 0.004,
        rotationSpeed: 0.014
    }
};

// ============================================
// CÂU HỎI QUIZ
// ============================================
const QUIZ_QUESTIONS = [
    {
        question: 'Hành tinh nào gần Mặt Trời nhất?',
        answers: ['Thủy Tinh', 'Kim Tinh', 'Trái Đất', 'Hỏa Tinh'],
        correct: 0
    },
    {
        question: 'Hành tinh nào lớn nhất trong hệ Mặt Trời?',
        answers: ['Thổ Tinh', 'Mộc Tinh', 'Thiên Vương Tinh', 'Hải Vương Tinh'],
        correct: 1
    },
    {
        question: 'Hành tinh nào có vành đai nổi tiếng?',
        answers: ['Mộc Tinh', 'Hải Vương Tinh', 'Thổ Tinh', 'Thiên Vương Tinh'],
        correct: 2
    },
    {
        question: 'Hành tinh nào được gọi là "Hành tinh Đỏ"?',
        answers: ['Kim Tinh', 'Hỏa Tinh', 'Mộc Tinh', 'Thủy Tinh'],
        correct: 1
    },
    {
        question: 'Hành tinh nào có sự sống (mà chúng ta biết)?',
        answers: ['Hỏa Tinh', 'Kim Tinh', 'Trái Đất', 'Mộc Tinh'],
        correct: 2
    },
    {
        question: 'Hành tinh nào quay ngược chiều so với các hành tinh khác?',
        answers: ['Thổ Tinh', 'Kim Tinh', 'Trái Đất', 'Hải Vương Tinh'],
        correct: 1
    },
    {
        question: 'Hành tinh nào xa Mặt Trời nhất?',
        answers: ['Thiên Vương Tinh', 'Thổ Tinh', 'Hải Vương Tinh', 'Mộc Tinh'],
        correct: 2
    },
    {
        question: 'Hành tinh nào nghiêng gần 98 độ, quay "nằm ngang"?',
        answers: ['Hải Vương Tinh', 'Thiên Vương Tinh', 'Thổ Tinh', 'Mộc Tinh'],
        correct: 1
    },
    {
        question: '71% bề mặt hành tinh nào là nước?',
        answers: ['Hỏa Tinh', 'Kim Tinh', 'Trái Đất', 'Hải Vương Tinh'],
        correct: 2
    },
    {
        question: 'Hành tinh nào có cơn bão Vết Đỏ Lớn kéo dài hơn 400 năm?',
        answers: ['Hải Vương Tinh', 'Thổ Tinh', 'Mộc Tinh', 'Hỏa Tinh'],
        correct: 2
    }
];

// ============================================
// BIẾN TOÀN CỤC
// ============================================
let scene, camera, renderer, controls;
let planets = {};
let planetMeshes = [];
let raycaster, mouse;
let isPaused = false;
let speedMultiplier = 1;
let currentQuizQuestion = 0;
let quizScore = 0;
let isQuizActive = false;

// ============================================
// KHỞI TẠO ỨNG DỤNG
// ============================================
function init() {
    // Tạo Scene
    scene = new THREE.Scene();
    
    // Tạo Camera
    camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(0, 40, 80);
    
    // Tạo Renderer
    renderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    document.getElementById('canvas-container').appendChild(renderer.domElement);
    
    // Tạo OrbitControls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 20;
    controls.maxDistance = 150;
    controls.enablePan = false;
    
    // Tạo Raycaster cho tương tác
    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();
    
    // Tạo nền sao
    createStarField();
    
    // Tạo ánh sáng
    createLights();
    
    // Tạo Mặt Trời và các hành tinh
    createSolarSystem();
    
    // Thêm sự kiện
    addEventListeners();
    
    // Ẩn loading screen
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 1500);
    
    // Bắt đầu animation loop
    animate();
}

// ============================================
// TẠO TRƯỜNG SAO
// ============================================
function createStarField() {
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 2000;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    
    for (let i = 0; i < starCount * 3; i += 3) {
        // Vị trí ngẫu nhiên trong không gian
        positions[i] = (Math.random() - 0.5) * 500;
        positions[i + 1] = (Math.random() - 0.5) * 500;
        positions[i + 2] = (Math.random() - 0.5) * 500;
        
        // Màu sắc (trắng với chút biến đổi)
        const brightness = 0.5 + Math.random() * 0.5;
        colors[i] = brightness;
        colors[i + 1] = brightness;
        colors[i + 2] = brightness + Math.random() * 0.2;
    }
    
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const starMaterial = new THREE.PointsMaterial({
        size: 0.8,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });
    
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
}

// ============================================
// TẠO ÁNH SÁNG
// ============================================
function createLights() {
    // Ánh sáng môi trường
    const ambientLight = new THREE.AmbientLight(0x333333, 0.5);
    scene.add(ambientLight);
    
    // Ánh sáng từ Mặt Trời (point light)
    const sunLight = new THREE.PointLight(0xffcc00, 2, 200);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);
}

// ============================================
// TẠO HỆ MẶT TRỜI
// ============================================
function createSolarSystem() {
    // Tạo từng hành tinh
    for (const [key, data] of Object.entries(PLANETS_DATA)) {
        createPlanet(key, data);
    }
}

function createPlanet(key, data) {
    // Tạo geometry và material
    const geometry = new THREE.SphereGeometry(data.radius, 32, 32);
    let material;
    
    if (key === 'sun') {
        // Mặt Trời phát sáng
        material = new THREE.MeshBasicMaterial({
            color: data.color,
            emissive: data.color,
            emissiveIntensity: 1
        });
    } else {
        // Các hành tinh khác
        material = new THREE.MeshStandardMaterial({
            color: data.color,
            metalness: 0.3,
            roughness: 0.7
        });
    }
    
    const planet = new THREE.Mesh(geometry, material);
    
    // Vị trí ban đầu
    if (data.orbitRadius > 0) {
        planet.position.x = data.orbitRadius;
    }
    
    // Lưu dữ liệu
    planet.userData = { 
        key: key,
        ...data,
        angle: Math.random() * Math.PI * 2 // Góc ban đầu ngẫu nhiên
    };
    
    // Thêm vào scene
    scene.add(planet);
    planets[key] = planet;
    planetMeshes.push(planet);
    
    // Tạo vành đai cho Thổ Tinh
    if (data.hasRings) {
        createRings(planet, data);
    }
    
    // Tạo quỹ đạo (ngoại trừ Mặt Trời)
    if (data.orbitRadius > 0) {
        createOrbit(data.orbitRadius);
    }
    
    // Thêm hiệu ứng glow cho Mặt Trời
    if (key === 'sun') {
        createSunGlow(planet, data);
    }
}

function createRings(planet, data) {
    const innerRadius = data.radius * 1.4;
    const outerRadius = data.radius * 2.2;
    
    const ringGeometry = new THREE.RingGeometry(innerRadius, outerRadius, 64);
    const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0xd4a574,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7
    });
    
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 2;
    planet.add(ring);
}

function createOrbit(radius) {
    const orbitGeometry = new THREE.BufferGeometry();
    const points = [];
    
    for (let i = 0; i <= 64; i++) {
        const angle = (i / 64) * Math.PI * 2;
        points.push(
            Math.cos(angle) * radius,
            0,
            Math.sin(angle) * radius
        );
    }
    
    orbitGeometry.setAttribute('position', 
        new THREE.Float32BufferAttribute(points, 3)
    );
    
    const orbitMaterial = new THREE.LineBasicMaterial({
        color: 0x444466,
        transparent: true,
        opacity: 0.3
    });
    
    const orbit = new THREE.Line(orbitGeometry, orbitMaterial);
    scene.add(orbit);
}

function createSunGlow(planet, data) {
    // Sprite glow
    const spriteMaterial = new THREE.SpriteMaterial({
        map: createGlowTexture(),
        color: 0xffcc00,
        transparent: true,
        blending: THREE.AdditiveBlending
    });
    
    const sprite = new THREE.Sprite(spriteMaterial);
    sprite.scale.set(data.radius * 4, data.radius * 4, 1);
    planet.add(sprite);
}

function createGlowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    
    const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    gradient.addColorStop(0, 'rgba(255, 200, 50, 1)');
    gradient.addColorStop(0.3, 'rgba(255, 150, 0, 0.5)');
    gradient.addColorStop(1, 'rgba(255, 100, 0, 0)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
    
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
}

// ============================================
// SỰ KIỆN
// ============================================
function addEventListeners() {
    // Resize
    window.addEventListener('resize', onWindowResize);
    
    // Click vào hành tinh
    renderer.domElement.addEventListener('click', onPlanetClick);
    
    // Hover
    renderer.domElement.addEventListener('mousemove', onMouseMove);
    
    // Touch cho mobile
    renderer.domElement.addEventListener('touchend', onTouchEnd);
    
    // Nút điều khiển
    document.getElementById('btn-reset').addEventListener('click', resetCamera);
    document.getElementById('btn-pause').addEventListener('click', togglePause);
    document.getElementById('btn-speed').addEventListener('click', changeSpeed);
    document.getElementById('btn-quiz').addEventListener('click', openQuiz);
    
    // Đóng panel thông tin
    document.getElementById('close-info').addEventListener('click', closePlanetInfo);
    
    // Quiz
    document.getElementById('close-quiz').addEventListener('click', closeQuiz);
    document.getElementById('restart-quiz').addEventListener('click', restartQuiz);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function onMouseMove(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    
    // Kiểm tra hover
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(planetMeshes);
    
    if (intersects.length > 0) {
        document.body.style.cursor = 'pointer';
    } else {
        document.body.style.cursor = 'default';
    }
}

function onPlanetClick(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(planetMeshes);
    
    if (intersects.length > 0) {
        const planet = intersects[0].object;
        showPlanetInfo(planet.userData);
    }
}

function onTouchEnd(event) {
    if (event.changedTouches.length > 0) {
        const touch = event.changedTouches[0];
        mouse.x = (touch.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(touch.clientY / window.innerHeight) * 2 + 1;
        
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(planetMeshes);
        
        if (intersects.length > 0) {
            const planet = intersects[0].object;
            showPlanetInfo(planet.userData);
        }
    }
}

// ============================================
// HIỂN THỊ THÔNG TIN HÀNH TINH
// ============================================
function showPlanetInfo(data) {
    const panel = document.getElementById('planet-info');
    
    document.getElementById('planet-emoji').textContent = data.emoji;
    document.getElementById('planet-name').textContent = data.name;
    document.getElementById('planet-size').textContent = data.size;
    document.getElementById('planet-distance').textContent = data.distance;
    document.getElementById('planet-temp').textContent = data.temp;
    document.getElementById('planet-fun').textContent = data.funFact;
    
    panel.classList.remove('hidden');
}

function closePlanetInfo() {
    document.getElementById('planet-info').classList.add('hidden');
}

// ============================================
// ĐIỀU KHIỂN
// ============================================
function resetCamera() {
    camera.position.set(0, 40, 80);
    controls.reset();
}

function togglePause() {
    isPaused = !isPaused;
    const btn = document.getElementById('btn-pause');
    const icon = document.getElementById('pause-icon');
    const text = btn.querySelector('.btn-text');
    
    if (isPaused) {
        icon.textContent = '▶️';
        text.textContent = 'Tiếp tục';
    } else {
        icon.textContent = '⏸️';
        text.textContent = 'Tạm dừng';
    }
}

function changeSpeed() {
    const speeds = [0.5, 1, 2, 4];
    const currentIndex = speeds.indexOf(speedMultiplier);
    speedMultiplier = speeds[(currentIndex + 1) % speeds.length];
    
    const btn = document.getElementById('btn-speed');
    btn.querySelector('.btn-text').textContent = `Tốc độ: ${speedMultiplier}x`;
}

// ============================================
// QUIZ GAME
// ============================================
function openQuiz() {
    document.getElementById('quiz-modal').classList.remove('hidden');
    isQuizActive = true;
    currentQuizQuestion = 0;
    quizScore = 0;
    updateQuizUI();
    showQuestion();
}

function closeQuiz() {
    document.getElementById('quiz-modal').classList.add('hidden');
    isQuizActive = false;
}

function restartQuiz() {
    currentQuizQuestion = 0;
    quizScore = 0;
    document.getElementById('quiz-result').classList.add('hidden');
    document.getElementById('quiz-content').style.display = 'block';
    updateQuizUI();
    showQuestion();
}

function updateQuizUI() {
    document.getElementById('quiz-current').textContent = currentQuizQuestion + 1;
    document.getElementById('quiz-total').textContent = QUIZ_QUESTIONS.length;
    document.getElementById('score-value').textContent = quizScore;
}

function showQuestion() {
    const question = QUIZ_QUESTIONS[currentQuizQuestion];
    document.getElementById('quiz-question').textContent = question.question;
    
    const answersContainer = document.getElementById('quiz-answers');
    answersContainer.innerHTML = '';
    
    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.addEventListener('click', () => checkAnswer(index));
        answersContainer.appendChild(btn);
    });
    
    document.getElementById('quiz-feedback').classList.add('hidden');
}

function checkAnswer(selectedIndex) {
    const question = QUIZ_QUESTIONS[currentQuizQuestion];
    const buttons = document.querySelectorAll('.answer-btn');
    const feedback = document.getElementById('quiz-feedback');
    const feedbackIcon = document.getElementById('feedback-icon');
    const feedbackText = document.getElementById('feedback-text');
    
    // Disable tất cả nút
    buttons.forEach((btn, index) => {
        btn.style.pointerEvents = 'none';
        if (index === question.correct) {
            btn.classList.add('correct');
        } else if (index === selectedIndex) {
            btn.classList.add('incorrect');
        }
    });
    
    // Hiển thị feedback
    feedback.classList.remove('hidden');
    
    if (selectedIndex === question.correct) {
        quizScore += 10;
        feedbackIcon.textContent = '🎉';
        feedbackText.textContent = 'Chính xác! Tuyệt vời lắm!';
        feedback.style.background = 'rgba(76, 175, 80, 0.2)';
    } else {
        feedbackIcon.textContent = '😅';
        feedbackText.textContent = `Sai rồi! Đáp án đúng là: ${question.answers[question.correct]}`;
        feedback.style.background = 'rgba(244, 67, 54, 0.2)';
    }
    
    updateQuizUI();
    
    // Chuyển câu hỏi tiếp theo sau 2 giây
    setTimeout(() => {
        currentQuizQuestion++;
        
        if (currentQuizQuestion >= QUIZ_QUESTIONS.length) {
            showQuizResult();
        } else {
            showQuestion();
        }
    }, 2000);
}

function showQuizResult() {
    document.getElementById('quiz-content').style.display = 'none';
    document.getElementById('quiz-feedback').classList.add('hidden');
    
    const result = document.getElementById('quiz-result');
    result.classList.remove('hidden');
    
    const maxScore = QUIZ_QUESTIONS.length * 10;
    document.getElementById('final-score').textContent = `${quizScore} / ${maxScore} điểm`;
    
    const percentage = (quizScore / maxScore) * 100;
    let message = '';
    
    if (percentage >= 90) {
        message = '🌟 Xuất sắc! Em là nhà thiên văn học tài ba!';
    } else if (percentage >= 70) {
        message = '👏 Giỏi lắm! Em hiểu rất nhiều về hệ Mặt Trời!';
    } else if (percentage >= 50) {
        message = '👍 Khá tốt! Cố gắng thêm nhé!';
    } else {
        message = '💪 Hãy khám phá thêm và thử lại nhé!';
    }
    
    document.getElementById('score-message').textContent = message;
}

// ============================================
// ANIMATION LOOP
// ============================================
function animate() {
    requestAnimationFrame(animate);
    
    if (!isPaused) {
        // Animation các hành tinh
        for (const [key, planet] of Object.entries(planets)) {
            const data = planet.userData;
            
            // Quay quanh trục
            planet.rotation.y += data.rotationSpeed * speedMultiplier;
            
            // Quay quanh Mặt Trời
            if (data.orbitRadius > 0) {
                data.angle += data.orbitSpeed * 0.01 * speedMultiplier;
                planet.position.x = Math.cos(data.angle) * data.orbitRadius;
                planet.position.z = Math.sin(data.angle) * data.orbitRadius;
            }
        }
    }
    
    controls.update();
    renderer.render(scene, camera);
}

// ============================================
// KHỞI CHẠY
// ============================================
window.addEventListener('load', init);
