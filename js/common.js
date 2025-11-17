// 通用函数库

// 显示提示弹窗
function showToast(message, duration = 2000) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// 显示确认弹窗
function showConfirm(title, message, confirmCallback, cancelCallback) {
    let modal = document.querySelector('.confirm-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.className = 'confirm-modal';
        modal.innerHTML = `
            <div class="confirm-content">
                <h3 class="confirm-title"></h3>
                <p class="confirm-message"></p>
                <div class="confirm-buttons">
                    <button class="btn btn-secondary cancel-btn">取消</button>
                    <button class="btn btn-primary confirm-btn">确定</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    modal.querySelector('.confirm-title').textContent = title || '确认操作';
    modal.querySelector('.confirm-message').textContent = message || '确定要执行此操作吗？';
    
    modal.querySelector('.cancel-btn').onclick = () => {
        modal.classList.remove('show');
        if (cancelCallback) cancelCallback();
    };
    
    modal.querySelector('.confirm-btn').onclick = () => {
        modal.classList.remove('show');
        if (confirmCallback) confirmCallback();
    };
    
    modal.classList.add('show');
}

// 返回上一页
function goBack() {
    window.history.back();
}

// 获取URL参数
function getQueryParam(key) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(key);
}

// 保存用户信息到本地存储
function saveUserInfo(userInfo) {
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
}

// 获取用户信息
function getUserInfo() {
    const userInfo = localStorage.getItem('userInfo');
    return userInfo ? JSON.parse(userInfo) : null;
}

// 检查是否是会员
function isMember() {
    const userInfo = getUserInfo();
    return userInfo && userInfo.isMember === true;
}

// 设置会员状态
function setMemberStatus(isMember) {
    const userInfo = getUserInfo() || {};
    userInfo.isMember = isMember;
    saveUserInfo(userInfo);
}

// 获取预约记录
function getBookingRecords() {
    const records = localStorage.getItem('bookingRecords');
    return records ? JSON.parse(records) : [];
}

// 保存预约记录
function saveBookingRecord(record) {
    const records = getBookingRecords();
    records.push(record);
    localStorage.setItem('bookingRecords', JSON.stringify(records));
}

// 删除预约记录
function deleteBookingRecord(index) {
    const records = getBookingRecords();
    if (index >= 0 && index < records.length) {
        records.splice(index, 1);
        localStorage.setItem('bookingRecords', JSON.stringify(records));
        return true;
    }
    return false;
}

// 初始化返回按钮
function initBackButton() {
    const backButton = document.querySelector('.header-back');
    if (backButton) {
        backButton.addEventListener('click', goBack);
    }
}