// การตั้งค่า Canvas สำหรับเอฟเฟคหิมะตก
const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');

let width, height, snowflakes;

// ฟังก์ชันปรับขนาด canvas ให้เต็มหน้าจอเสมอ
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createSnowflakes();
}

// ฟังก์ชันสร้างเม็ดหิมะ
function createSnowflakes() {
    // กำหนดจำนวนเม็ดหิมะตามความกว้างหน้าจอ (เพื่อไม่ให้มือถือโหลดหนักไป)
    const numberOfSnowflakes = width < 768 ? 50 : 150; 
    snowflakes = [];
    for (let i = 0; i < numberOfSnowflakes; i++) {
        snowflakes.push({
            x: Math.random() * width,        // ตำแหน่ง X สุ่ม
            y: Math.random() * height,       // ตำแหน่ง Y สุ่ม
            radius: Math.random() * 3 + 1,   // ขนาด (radius) สุ่ม 1-4px
            speed: Math.random() * 1 + 0.5,  // ความเร็วตกลงสุ่ม
            opacity: Math.random() * 0.5 + 0.3 // ความโปร่งแสงสุ่ม
        });
    }
}

// ฟังก์ชันวาดเม็ดหิมะแต่ละเฟรม
function draw() {
    ctx.clearRect(0, 0, width, height); // ล้างเฟรมเก่า
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'; // สีขาว (มี opacity)
    ctx.beginPath();
    for (let i = 0; i < snowflakes.length; i++) {
        const f = snowflakes[i];
        // วาดรูปวงกลม (เม็ดหิมะ)
        ctx.moveTo(f.x, f.y);
        ctx.arc(f.x, f.y, f.radius, 0, Math.random() * Math.PI * 2, true);
    }
    ctx.fill();
    update();
}

// ฟังก์ชันอัปเดตตำแหน่งหิมะให้ตกลงมา
function update() {
    for (let i = 0; i < snowflakes.length; i++) {
        const f = snowflakes[i];
        f.y += f.speed; // ตกลงมาตามความเร็ว

        // ถ้าตกทะลุหน้าจอขอบล่าง ให้กลับไปเริ่มใหม่ขอบบน
        if (f.y > height) {
            f.y = -10;
            f.x = Math.random() * width;
        }
    }
}

// ฟังก์ชันรันอนิเมชั่น
function animate() {
    draw();
    requestAnimationFrame(animate); // เรียกใช้ฟังก์ชันตัวเองในเฟรมถัดไป
}

// เริ่มต้นใช้งาน
window.addEventListener('resize', resize); // เมื่อปรับขนาดหน้าจอ
resize(); // ปรับขนาดครั้งแรก
animate(); // เริ่มอนิเมชั่น