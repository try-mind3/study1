const fortunes = [
    "오늘 하루, 예상치 못한 좋은 소식이 당신을 찾아옵니다.",
    "꾸준함이 결실을 맺는 날입니다. 하던 일을 계속 밀고 나가세요.",
    "새로운 만남이 당신의 삶에 긍정적인 변화를 가져다줄 것입니다.",
    "오늘은 평소보다 더 용기를 내어 도전해보세요. 성공이 기다리고 있습니다.",
    "당신의 따뜻한 말이 누군가에게 큰 위로가 될 것입니다.",
    "금전운이 좋은 날입니다. 작은 이익이라도 감사히 여기세요.",
    "건강에 신경 써야 할 때입니다. 가벼운 운동으로 활력을 되찾으세요.",
    "오랜 친구에게서 반가운 연락이 올 수 있습니다.",
    "창의적인 아이디어가 샘솟는 날입니다. 메모하는 습관을 들이세요.",
    "실수해도 괜찮습니다. 실패는 성공의 어머니입니다."
];

const fortuneMessage = document.getElementById('fortune-message');
const newFortuneBtn = document.getElementById('new-fortune-btn');

newFortuneBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    fortuneMessage.textContent = fortunes[randomIndex];
});