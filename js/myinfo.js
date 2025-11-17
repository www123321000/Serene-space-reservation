// 我的页面JavaScript

// 保存用户信息到本地存储
function saveUserInfo(userInfo) {
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
}

// 从本地存储获取用户信息
function getUserInfo() {
    const userInfoStr = localStorage.getItem('userInfo');
    return userInfoStr ? JSON.parse(userInfoStr) : null;
}

// 显示提示信息
function showToast(message) {
    // 检查是否已存在toast元素
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            padding: 10px 20px;
            background-color: rgba(0, 0, 0, 0.7);
            color: white;
            border-radius: 4px;
            z-index: 99999;
            font-size: 14px;
        `;
        document.body.appendChild(toast);
    }
    
    toast.textContent = message;
    toast.style.display = 'block';
    
    // 2秒后自动隐藏
    setTimeout(() => {
        toast.style.display = 'none';
    }, 2000);
}

// 获取URL参数
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// 显示注册弹窗
function showRegisterModal() {
    const modal = document.getElementById('registerModal');
    modal.classList.add('show');
}

// 关闭注册弹窗
function closeRegisterModal() {
    const modal = document.getElementById('registerModal');
    modal.classList.remove('show');
}

// 提交注册信息
function submitRegister() {
    const nicknameInput = document.getElementById('nickname');
    const nickname = nicknameInput.value.trim();
    
    if (!nickname) {
        showToast('请输入昵称');
        return;
    }
    
    // 生成随机ID
    const userId = 'U' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    
    // 保存用户信息
    const userInfo = {
        nickname: nickname,
        id: userId,
        isMember: false,
        avatar: null
    };
    
    saveUserInfo(userInfo);
    
    // 更新页面显示
    updateUserInfoDisplay();
    
    // 关闭弹窗并显示成功提示
    closeRegisterModal();
    showToast('注册成功');
}

// 更新用户信息显示
function updateUserInfoDisplay() {
    const userInfo = getUserInfo();
    const userNameElem = document.getElementById('userName');
    const userIdElem = document.getElementById('userId');
    const memberStatusElem = document.getElementById('memberStatus');
    
    if (userInfo) {
        userNameElem.textContent = userInfo.nickname;
        userIdElem.textContent = `ID：${userInfo.id}`;
        
        // 更新会员状态
        const statusTextElem = memberStatusElem.querySelector('.status-text');
        if (userInfo.isMember) {
            statusTextElem.textContent = '会员用户';
            statusTextElem.classList.add('member');
        } else {
            statusTextElem.textContent = '普通用户';
            statusTextElem.classList.remove('member');
        }
    } else {
        userNameElem.textContent = '游客';
        userIdElem.textContent = 'ID：未登录';
    }
}

// 初始化头像点击事件
function initAvatarClick() {
    const avatar = document.getElementById('userAvatar');
    avatar.addEventListener('click', () => {
        if (!getUserInfo()) {
            showRegisterModal();
        } else {
            // 已登录用户点击头像显示退出登录确认
            if (confirm('确定要退出登录切换账号吗？')) {
                // 清除用户信息
                localStorage.removeItem('userInfo');
                // 更新页面显示
                updateUserInfoDisplay();
                showToast('已退出登录');
            }
        }
    });
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    // 检查URL参数是否有会员购买成功的提示
    if (getQueryParam('memberSuccess') === 'true') {
        showToast('月卡购买成功');
    }
    
    // 更新用户信息显示
    updateUserInfoDisplay();
    
    // 初始化头像点击事件
    initAvatarClick();
});