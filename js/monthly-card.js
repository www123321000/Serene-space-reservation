// 月卡订购页JavaScript

// 模拟支付流程
function simulatePayment() {
    // 这里应该是实际的支付API调用
    // 这里我们使用setTimeout模拟支付过程
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // 模拟支付成功
            resolve(true);
        }, 1500);
    });
}

// 购买月卡
async function purchaseMonthlyCard() {
    // 检查用户是否已登录
    const user = getUserInfo();
    if (!user || !user.id) {
        showToast('请先登录');
        setTimeout(() => {
            location.href = 'myinfo.html';
        }, 1000);
        return;
    }

    try {
        // 显示加载提示
        showToast('处理中...');
        
        // 模拟支付过程
        const paymentSuccess = await simulatePayment();
        
        if (paymentSuccess) {
            // 支付成功，标记用户为会员
            const expiryDate = new Date();
            expiryDate.setDate(expiryDate.getDate() + 30); // 会员有效期30天
            
            // 更新用户信息，设置会员状态
            user.isMember = true;
            user.memberExpiryDate = expiryDate.getTime();
            saveUserInfo(user);
            
            // 显示成功弹窗
            const successModal = document.getElementById('successModal');
            successModal.style.display = 'flex';
        } else {
            showToast('支付失败，请重试');
        }
    } catch (error) {
        console.error('购买失败:', error);
        showToast('购买失败，请稍后再试');
    }
}

// 关闭成功弹窗
function closeSuccessModal() {
    const successModal = document.getElementById('successModal');
    successModal.style.display = 'none';
    
    // 跳转到我的页面
    location.href = 'myinfo.html';
}

// 检查用户是否为会员
function isMember() {
    const user = getUserInfo();
    return user && user.isMember && user.memberExpiryDate && Date.now() < user.memberExpiryDate;
}

// 检查用户是否已经是会员
function checkMemberStatus() {
    const user = getUserInfo();
    const buyButton = document.getElementById('buyButton');
    
    if (isMember()) {
        // 会员未过期
        const expiryDate = new Date(user.memberExpiryDate);
        const formattedDate = `${expiryDate.getFullYear()}-${String(expiryDate.getMonth() + 1).padStart(2, '0')}-${String(expiryDate.getDate()).padStart(2, '0')}`;
        
        buyButton.textContent = `会员有效期至: ${formattedDate}`;
        buyButton.disabled = true;
        buyButton.classList.add('btn-disabled');
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    // 初始化返回按钮
    initBackButton();
    
    // 检查会员状态
    checkMemberStatus();
    
    // 为购买按钮添加点击效果
    const buyButton = document.getElementById('buyButton');
    if (buyButton) {
        buyButton.addEventListener('touchstart', () => {
            if (!buyButton.disabled) {
                buyButton.classList.add('btn-active');
            }
        });
        
        buyButton.addEventListener('touchend', () => {
            if (!buyButton.disabled) {
                setTimeout(() => {
                    buyButton.classList.remove('btn-active');
                }, 150);
            }
        });
    }
});