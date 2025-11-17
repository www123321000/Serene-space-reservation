// 选择时间页JavaScript

// 静音舱数据
const cabinData = {
    cabin001: {
        id: 'cabin001',
        name: '图书馆静音舱101',
        capacity: 1,
        regularPrice: 4,
        peakPrice: 6,
        image: 'images/cabin1.jpg'
    },
    cabin002: {
        id: 'cabin002',
        name: '图书馆静音舱102',
        capacity: 2,
        regularPrice: 7,
        peakPrice: 9,
        image: 'images/cabin2.jpg'
    },
    cabin003: {
        id: 'cabin003',
        name: '图书馆静音舱201',
        capacity: 1,
        regularPrice: 4,
        peakPrice: 6,
        image: 'images/cabin3.jpg'
    },
    cabin004: {
        id: 'cabin004',
        name: '图书馆静音舱202',
        capacity: 1,
        regularPrice: 4,
        peakPrice: 6,
        image: 'images/cabin4.jpg'
    }
};

// 高峰时段定义（18:00-22:00）
const isPeakHour = (hour) => {
    return hour >= 18 && hour < 22;
};

// 当前选择的静音舱
let currentCabin = cabinData.cabin001;

// 当前选择的日期
let currentDate = 'today';

// 当前选择的时间段
let selectedSlots = [];

// 生成时间段
function generateTimeSlots() {
    const timeSlotsContainer = document.getElementById('timeSlots');
    timeSlotsContainer.innerHTML = '';
    
    // 重置选中的时间段
    selectedSlots = [];
    
    // 生成6:00到23:00的时间段
    for (let hour = 6; hour < 23; hour++) {
        const timeSlot = createTimeSlot(hour);
        timeSlotsContainer.appendChild(timeSlot);
    }
    
    // 更新费用
    updatePrice();
}

// 创建单个时间段元素
function createTimeSlot(hour) {
    const slot = document.createElement('div');
    const timeText = `${hour}:00-${hour + 1}:00`;
    
    slot.className = 'time-slot';
    slot.dataset.hour = hour;
    
    // 创建时间段文本元素
    const timeTextSpan = document.createElement('div');
    timeTextSpan.textContent = timeText;
    slot.appendChild(timeTextSpan);
    
    // 根据时段设置价格和样式
    const isPeak = isPeakHour(hour);
    const price = isPeak ? currentCabin.peakPrice : currentCabin.regularPrice;
    
    // 添加价格显示
    const priceSpan = document.createElement('div');
    priceSpan.className = 'time-slot-price';
    priceSpan.textContent = `${price}元`;
    slot.appendChild(priceSpan);
    
    // 添加时段类型样式
    slot.classList.add(isPeak ? 'peak' : 'regular');
    
    // 根据不同情况设置时间段状态
    // 这里模拟一些数据，实际应该从服务器获取
    const status = getRandomSlotStatus(hour);
    slot.classList.add(status);
    
    // 只有可用状态的时间段可以点击
    if (status === 'available') {
        slot.addEventListener('click', () => toggleTimeSlot(slot));
    }
    
    return slot;
}

// 获取随机时间段状态（用于演示）
function getRandomSlotStatus(hour) {
    const random = Math.random();
    
    // 当前时间之前的时段不可预约
    const now = new Date();
    if (currentDate === 'today' && hour < now.getHours()) {
        return 'unavailable';
    }
    
    // 随机生成一些已预约和本人已预约的时段
    if (random < 0.2) return 'booked';
    if (random < 0.3) return 'my-booking';
    return 'available';
}

// 切换时间段选择状态
function toggleTimeSlot(slot) {
    const hour = parseInt(slot.dataset.hour);
    
    if (slot.classList.contains('selected')) {
        // 取消选中
        slot.classList.remove('selected');
        selectedSlots = selectedSlots.filter(h => h !== hour);
    } else {
        // 选中
        slot.classList.add('selected');
        selectedSlots.push(hour);
        // 按小时排序
        selectedSlots.sort((a, b) => a - b);
    }
    
    updatePrice();
}

// 更新费用显示
function updatePrice() {
    const priceElement = document.getElementById('totalPrice');
    
    // 会员费用为0元，非会员按小时计算
    if (isMember()) {
        priceElement.textContent = '0元';
    } else {
        // 分别计算常规时段和高峰时段的价格
        let totalPrice = 0;
        selectedSlots.forEach(hour => {
            const isPeak = isPeakHour(hour);
            totalPrice += isPeak ? currentCabin.peakPrice : currentCabin.regularPrice;
        });
        priceElement.textContent = `${totalPrice}元`;
    }
    
    // 显示会员标识
    const memberBadge = document.getElementById('memberBadge');
    if (memberBadge) {
        memberBadge.style.display = isMember() ? 'block' : 'none';
    }
    
    // 启用或禁用确认按钮
    const confirmButton = document.querySelector('.confirm-btn');
    if (confirmButton) {
        confirmButton.disabled = selectedSlots.length === 0;
        if (selectedSlots.length === 0) {
            confirmButton.classList.add('btn-disabled');
        } else {
            confirmButton.classList.remove('btn-disabled');
        }
    }
}

// 切换日期标签
function switchDateTab(tab) {
    // 移除所有标签的active状态
    document.querySelectorAll('.date-tab').forEach(t => {
        t.classList.remove('active');
    });
    
    // 添加当前标签的active状态
    tab.classList.add('active');
    currentDate = tab.dataset.date;
    
    // 重新生成时间段
    generateTimeSlots();
}

// 检查用户是否为会员
function isMember() {
    const user = getUserInfo();
    return user && user.isMember && user.memberExpiryDate && Date.now() < user.memberExpiryDate;
}

// 确认预约
function confirmBooking() {
    // 检查是否登录
    if (!getUserInfo()) {
        showToast('请先登录');
        setTimeout(() => {
            location.href = 'myinfo.html';
        }, 1500);
        return;
    }
    
    // 检查是否选择了时间段
    if (selectedSlots.length === 0) {
        showToast('请选择时间段');
        return;
    }
    
    // 检查会员单次预约时长限制（最多4小时）
    if (isMember() && selectedSlots.length > 4) {
        showToast('会员单次预约最多4小时');
        return;
    }
    
    // 获取开始和结束时间
    const startTime = Math.min(...selectedSlots);
    const endTime = Math.max(...selectedSlots) + 1;
    
    // 获取当前日期
    const today = new Date();
    let bookingDate;
    
    switch (currentDate) {
        case 'today':
            bookingDate = new Date(today);
            break;
        case 'tomorrow':
            bookingDate = new Date(today);
            bookingDate.setDate(bookingDate.getDate() + 1);
            break;
        case 'dayafter':
            bookingDate = new Date(today);
            bookingDate.setDate(bookingDate.getDate() + 2);
            break;
    }
    
    // 格式化日期
    const dateStr = bookingDate.toISOString().split('T')[0];
    const timeRange = `${startTime.toString().padStart(2, '0')}:00-${endTime.toString().padStart(2, '0')}:00`;
    
    // 创建预约记录
    const bookingRecord = {
        cabinId: currentCabin.id,
        cabinName: currentCabin.name,
        cabinImage: currentCabin.image,
        date: dateStr,
        timeRange: timeRange,
        duration: selectedSlots.length,
        price: isMember() ? 0 : (selectedSlots.length * currentCabin.price),
        timestamp: Date.now()
    };
    
    // 保存预约记录
    saveBookingRecord(bookingRecord);
    
    // 显示成功提示并跳转
    showToast('预约成功');
    setTimeout(() => {
        location.href = 'booking-record.html';
    }, 1500);
}

// 加载静音舱信息
function loadCabinInfo() {
    const cabinId = getQueryParam('id') || 'cabin001';
    
    if (cabinData[cabinId]) {
        currentCabin = cabinData[cabinId];
        
        // 更新页面显示
        document.getElementById('cabinImage').src = currentCabin.image;
        document.getElementById('cabinImage').alt = currentCabin.name;
        document.getElementById('cabinName').textContent = currentCabin.name;
        document.getElementById('cabinCapacity').textContent = `可容纳人数：${currentCabin.capacity}`;
        document.getElementById('cabinPrice').textContent = `${currentCabin.regularPrice}元/小时起`;
        
        // 更新价格图例
        if (document.getElementById('regularPriceText')) {
            document.getElementById('regularPriceText').textContent = `${currentCabin.regularPrice}元/小时`;
        }
        if (document.getElementById('peakPriceText')) {
            document.getElementById('peakPriceText').textContent = `${currentCabin.peakPrice}元/小时`;
        }
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    // 初始化返回按钮
    initBackButton();
    
    // 加载静音舱信息
    loadCabinInfo();
    
    // 初始化日期选择事件
    document.querySelectorAll('.date-tab').forEach(tab => {
        tab.addEventListener('click', () => switchDateTab(tab));
    });
    
    // 生成时间段
    generateTimeSlots();
});