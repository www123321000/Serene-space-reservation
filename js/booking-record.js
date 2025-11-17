// 预约记录页JavaScript

// 加载预约记录
function loadBookingRecords() {
    const bookingList = document.getElementById('bookingList');
    const emptyState = document.getElementById('emptyState');
    
    // 获取预约记录
    const records = getBookingRecords();
    
    // 清空列表
    while (bookingList.firstChild) {
        if (bookingList.firstChild === emptyState) {
            break;
        }
        bookingList.removeChild(bookingList.firstChild);
    }
    
    // 隐藏或显示空状态
    if (records.length === 0) {
        emptyState.style.display = 'flex';
    } else {
        emptyState.style.display = 'none';
        
        // 按时间倒序排列（最新的在前面）
        records.sort((a, b) => b.timestamp - a.timestamp);
        
        // 添加记录项
        records.forEach((record, index) => {
            const bookingItem = createBookingItem(record, index);
            bookingList.insertBefore(bookingItem, emptyState);
        });
    }
}

// 创建预约记录项
function createBookingItem(record, index) {
    const item = document.createElement('div');
    item.className = 'booking-item';
    
    item.innerHTML = `
        <div class="booking-item-header">
            <div class="booking-item-image">
                <img src="${record.cabinImage}" alt="${record.cabinName}">
            </div>
            <div class="booking-item-info">
                <h3 class="booking-item-name">${record.cabinName}</h3>
                <p class="booking-item-date">预约时间：${record.date} ${record.timeRange}</p>
                <p class="booking-item-price">¥${record.price}</p>
            </div>
        </div>
        <div class="booking-item-actions">
            <button class="edit-btn" onclick="editBooking(${index})">编辑</button>
            <button class="cancel-btn" onclick="cancelBooking(${index})">取消</button>
        </div>
    `;
    
    return item;
}

// 编辑预约
function editBooking(index) {
    const records = getBookingRecords();
    const record = records[index];
    
    if (record) {
        // 这里简化处理，直接跳转到选择时间页面
        showToast('编辑功能开发中');
        // 实际应该带上更多参数，让选择时间页面预填充已有信息
        // location.href = `select-time.html?id=${record.cabinId}&edit=${index}`;
    }
}

// 取消预约
function cancelBooking(index) {
    showConfirm(
        '取消预约',
        '确定要取消这个预约吗？',
        () => {
            // 确认取消
            const success = deleteBookingRecord(index);
            if (success) {
                showToast('预约已取消');
                loadBookingRecords(); // 重新加载记录
            } else {
                showToast('操作失败，请重试');
            }
        },
        () => {
            // 取消操作
            console.log('取消删除');
        }
    );
}

// 添加模拟数据（如果需要）
function addMockData() {
    const records = getBookingRecords();
    
    if (records.length === 0) {
        // 添加一些模拟数据以便展示
        const mockRecords = [
            {
                cabinId: 'cabin001',
                cabinName: '图书馆静音舱101',
                cabinImage: 'images/cabin1.jpg',
                date: '2025-11-16',
                timeRange: '10:00-12:00',
                duration: 2,
                price: 10,
                timestamp: Date.now() - 86400000
            },
            {
                cabinId: 'cabin003',
                cabinName: '图书馆静音舱201',
                cabinImage: 'images/cabin3.jpg',
                date: '2025-11-17',
                timeRange: '14:00-16:00',
                duration: 2,
                price: 10,
                timestamp: Date.now() - 43200000
            }
        ];
        
        mockRecords.forEach(record => {
            saveBookingRecord(record);
        });
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    // 初始化返回按钮
    initBackButton();
    
    // 添加模拟数据（仅用于演示）
    addMockData();
    
    // 加载预约记录
    loadBookingRecords();
});