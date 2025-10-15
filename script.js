// 辅助功能系统逻辑
let currentStep = 1;
let selectedAuth = 'root'; // 默认选择Root授权
let selectedKernel = '';
let selectedProcess = '';
let activeFeatures = [];
let memoryEnabled = false;
let authSuccess = false;

// 武器数据
const weapons = {
    assault: [
        {id: "m416", name: "M416", desc: "5.56mm 全自动突击步枪"},
        {id: "akm", name: "AKM", desc: "7.62mm 高伤害突击步枪"},
        {id: "scar", name: "SCAR-L", desc: "5.56mm 稳定型突击步枪"},
        {id: "m16", name: "M16A4", desc: "5.56mm 三连发突击步枪"},
        {id: "groza", name: "Groza", desc: "7.62mm 空投武器"},
        {id: "aug", name: "AUG A3", desc: "5.56mm 空投武器"},
        {id: "qbz", name: "QBZ", desc: "5.56mm 国产突击步枪"},
        {id: "g36c", name: "G36C", desc: "5.56mm 雪地专属武器"}
    ],
    sniper: [
        {id: "awm", name: "AWM", desc: ".300马格南 最强狙击枪"},
        {id: "m24", name: "M24", desc: "7.62mm 高伤害狙击枪"},
        {id: "kar98k", name: "Kar98k", desc: "7.62mm 经典狙击枪"},
        {id: "sks", name: "SKS", desc: "7.62mm 连发狙击枪"},
        {id: "mini14", name: "Mini14", desc: "5.56mm 连发狙击枪"},
        {id: "slr", name: "SLR", desc: "7.62mm 高伤害连狙"},
        {id: "qbu", name: "QBU", desc: "5.56mm 国产狙击枪"}
    ],
    smg: [
        {id: "uzi", name: "UZI", desc: "9mm 高射速冲锋枪"},
        {id: "ump9", name: "UMP9", desc: "9mm 稳定型冲锋枪"},
        {id: "vector", name: "Vector", desc: ".45ACP 高射速冲锋枪"},
        {id: "tommy", name: "汤姆逊", desc: ".45ACP 大容量冲锋枪"}
    ],
    lmg: [
        {id: "m249", name: "M249", desc: "5.56mm 轻机枪"},
        {id: "dp28", name: "DP-28", desc: "7.62mm 轻机枪"}
    ],
    pistol: [
        {id: "p92", name: "P92", desc: "9mm 手枪"},
        {id: "p1911", name: "P1911", desc: ".45ACP 手枪"},
        {id: "r1895", name: "R1895", desc: "7.62mm 左轮手枪"},
        {id: "r45", name: "R45", desc: ".45ACP 左轮手枪"},
        {id: "skorpion", name: "蝎式手枪", desc: "9mm 全自动手枪"}
    ],
    shotgun: [
        {id: "s686", name: "S686", desc: "12号口径 双管霰弹枪"},
        {id: "s1897", name: "S1897", desc: "12号口径 泵动霰弹枪"},
        {id: "s12k", name: "S12K", desc: "12号口径 半自动霰弹枪"},
        {id: "dbs", name: "DBS", desc: "12号口径 空投霰弹枪"}
    ],
    special: [
        {id: "crossbow", name: "十字弩", desc: "无声远程武器"},
        {id: "pan", name: "平底锅", desc: "近战武器兼护具"},
        {id: "flaregun", name: "信号枪", desc: "召唤空投物资"}
    ]
};

// 武器皮肤数据
const weaponSkins = {
    basic: [
        {name: "默认", desc: "基础外观"},
        {name: "军绿", desc: "军用绿色"},
        {name: "沙漠", desc: "沙漠迷彩"},
        {name: "雪地", desc: "雪地迷彩"}
    ],
    camouflage: [
        {name: "丛林迷彩", desc: "绿色迷彩图案"},
        {name: "沙漠迷彩", desc: "黄色迷彩图案"},
        {name: "雪地迷彩", desc: "白色迷彩图案"},
        {name: "城市迷彩", desc: "灰色迷彩图案"},
        {name: "数字迷彩", desc: "现代数字迷彩"}
    ],
    rare: [
        {name: "黄金", desc: "稀有度: 史诗"},
        {name: "白金", desc: "稀有度: 史诗"},
        {name: "赤金", desc: "稀有度: 传说"},
        {name: "钻石", desc: "稀有度: 神话"}
    ],
    theme: [
        {name: "龙纹", desc: "中国风主题"},
        {name: "虎纹", desc: "猛虎主题"},
        {name: "火焰", desc: "火焰主题"},
        {name: "寒冰", desc: "冰晶主题"},
        {name: "雷电", desc: "雷电主题"}
    ],
    effect: [
        {name: "流光", desc: "动态流光效果"},
        {name: "霓虹", desc: "霓虹灯效果"},
        {name: "全息", desc: "全息投影效果"},
        {name: "熔岩", desc: "熔岩流动效果"}
    ],
    festival: [
        {name: "春节", desc: "春节限定"},
        {name: "万圣节", desc: "万圣节限定"},
        {name: "圣诞节", desc: "圣诞节限定"},
        {name: "情人节", desc: "情人节限定"}
    ]
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 默认选中Root授权
    setupStep2();
});

// 初始化武器列表
function initWeaponList() {
    const weaponList = document.getElementById('weapon-list');
    weaponList.innerHTML = '';
    
    weapons.assault.forEach(weapon => {
        const item = document.createElement('div');
        item.className = 'item' + (weapon.id === 'm416' ? ' selected' : '');
        item.setAttribute('data-weapon', weapon.id);
        item.innerHTML = `
            <div class="item-name">${weapon.name}</div>
            <div class="item-desc">${weapon.desc}</div>
        `;
        weaponList.appendChild(item);
    });
    
    // 武器选择事件
    document.querySelectorAll('#weapon-list .item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('#weapon-list .item').forEach(i => i.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
}

// 初始化武器皮肤
function initWeaponSkins() {
    const skinGrid = document.getElementById('weapon-skin-grid');
    skinGrid.innerHTML = '';
    
    weaponSkins.basic.forEach(skin => {
        const item = document.createElement('div');
        item.className = 'skin-item' + (skin.name === '默认' ? ' selected' : '');
        item.innerHTML = `
            <div class="skin-preview">${skin.name}皮肤</div>
            <div class="skin-name">${skin.name}</div>
            <div class="skin-desc">${skin.desc}</div>
        `;
        skinGrid.appendChild(item);
    });
    
    // 皮肤选择事件
    document.querySelectorAll('#weapon-skin-grid .skin-item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('#weapon-skin-grid .skin-item').forEach(i => i.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
}

// 系统标签切换
document.querySelectorAll('.system-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        if (this.classList.contains('disabled')) {
            if (this.getAttribute('data-system') === 'beauty') {
                alert('请先在辅助功能系统中完成Root或Shizuku授权，才能使用美化系统功能。');
            }
            return;
        }
        
        const system = this.getAttribute('data-system');
        
        // 更新激活标签
        document.querySelectorAll('.system-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        // 显示对应系统
        document.querySelectorAll('.system-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(system + '-system').classList.add('active');
    });
});

// 美化系统标签切换
document.querySelectorAll('.beauty-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        const beautyType = this.getAttribute('data-beauty');
        
        // 更新激活标签
        document.querySelectorAll('.beauty-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        // 显示对应内容
        document.querySelectorAll('.beauty-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(beautyType + '-content').classList.add('active');
    });
});

// 授权选择
function selectAuth(authType) {
    selectedAuth = authType;
    
    // 更新复选框状态
    document.querySelectorAll('.auth-checkbox').forEach(cb => cb.classList.remove('checked'));
    document.getElementById(authType + '-checkbox').classList.add('checked');
    
    // 启用下一步按钮
    document.getElementById('next-btn').disabled = false;
}

// 下一步
function nextStep() {
    if (currentStep < 4) {
        document.getElementById('step' + currentStep).classList.remove('active');
        currentStep++;
        document.getElementById('step' + currentStep).classList.add('active');
        
        // 根据步骤更新内容
        if (currentStep === 2) {
            setupStep2();
        } else if (currentStep === 3) {
            setupStep3();
        } else if (currentStep === 4) {
            setupStep4();
        }
    }
}

// 上一步
function prevStep() {
    if (currentStep > 1) {
        document.getElementById('step' + currentStep).classList.remove('active');
        currentStep--;
        document.getElementById('step' + currentStep).classList.add('active');
    }
}

// 设置步骤2
function setupStep2() {
    if (selectedAuth === 'root') {
        document.getElementById('step2-title').textContent = 'Root权限检测';
        document.getElementById('root-check-section').style.display = 'block';
        document.getElementById('shizuku-check-section').style.display = 'none';
        document.getElementById('kernel-selection-section').style.display = 'none';
        document.getElementById('driver-loading-section').style.display = 'none';
        document.getElementById('process-selection-section').style.display = 'none';
        // 自动开始Root检测
        setTimeout(() => {
            checkRootAccess();
        }, 500);
    } else if (selectedAuth === 'shizuku') {
        document.getElementById('step2-title').textContent = 'Shizuku服务连接';
        document.getElementById('root-check-section').style.display = 'none';
        document.getElementById('shizuku-check-section').style.display = 'block';
        document.getElementById('kernel-selection-section').style.display = 'none';
        document.getElementById('driver-loading-section').style.display = 'none';
        document.getElementById('process-selection-section').style.display = 'none';
        // 显示Shizuku连接指南
        document.getElementById('shizuku-status-area').style.display = 'none';
        document.getElementById('shizuku-not-connected').style.display = 'none';
    } else {
        document.getElementById('step2-title').textContent = '选择游戏进程';
        document.getElementById('root-check-section').style.display = 'none';
        document.getElementById('shizuku-check-section').style.display = 'none';
        document.getElementById('kernel-selection-section').style.display = 'none';
        document.getElementById('driver-loading-section').style.display = 'none';
        document.getElementById('process-selection-section').style.display = 'block';
        document.getElementById('next-btn-2').disabled = false;
    }
}

// 检查Root权限 - 设置20%成功率
function checkRootAccess() {
    const progressBar = document.getElementById('root-check-progress');
    const statusText = document.getElementById('root-status-text');
    const retryBtn = document.getElementById('retry-root-btn');
    const retryTips = document.getElementById('root-retry-tips');
    
    progressBar.style.width = '0%';
    statusText.textContent = '检测中...';
    statusText.className = 'status';
    retryBtn.style.display = 'none';
    retryTips.style.display = 'none';
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 10;
        progressBar.style.width = progress + '%';
        
        if (progress >= 100) {
            clearInterval(interval);
            progressBar.style.width = '100%';
            
            // 20%几率成功
            if (Math.random() <= 0.2) {
                statusText.textContent = 'Root权限检测成功 ✓';
                statusText.className = 'status status-active';
                
                // 设置授权成功标志
                authSuccess = true;
                updateBeautySystemAccess();
                
                // 显示内核版本选择
                document.getElementById('kernel-selection-section').style.display = 'block';
            } else {
                statusText.textContent = 'Root权限检测失败 ✗';
                statusText.className = 'status';
                retryBtn.style.display = 'inline-block';
                retryTips.style.display = 'block';
            }
        }
    }, 200);
}

// 检查Shizuku连接
function checkShizukuConnection() {
    const statusArea = document.getElementById('shizuku-status-area');
    const progressBar = document.getElementById('shizuku-check-progress');
    const statusText = document.getElementById('shizuku-status-text');
    const retryBtn = document.getElementById('retry-shizuku-btn');
    const notConnectedAlert = document.getElementById('shizuku-not-connected');
    const connectBtn = document.getElementById('connect-shizuku-btn');
    
    // 显示状态区域
    statusArea.style.display = 'block';
    connectBtn.style.display = 'none';
    
    progressBar.style.width = '0%';
    statusText.textContent = '连接中...';
    statusText.className = 'status';
    retryBtn.style.display = 'none';
    notConnectedAlert.style.display = 'none';
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 10;
        progressBar.style.width = progress + '%';
        
        if (progress >= 100) {
            clearInterval(interval);
            progressBar.style.width = '100%';
            
            // 70%几率连接成功
            if (Math.random() > 0.3) {
                statusText.textContent = 'Shizuku服务连接成功 ✓';
                statusText.className = 'status status-active';
                
                // 设置授权成功标志
                authSuccess = true;
                updateBeautySystemAccess();
                
                // 显示进程选择
                document.getElementById('process-selection-section').style.display = 'block';
                document.getElementById('next-btn-2').disabled = false;
            } else {
                statusText.textContent = 'Shizuku服务连接失败 ✗';
                statusText.className = 'status';
                retryBtn.style.display = 'inline-block';
                notConnectedAlert.style.display = 'block';
            }
        }
    }, 200);
}

// 选择内核版本
function selectKernelVersion(element, version) {
    selectedKernel = version;
    
    // 更新复选框状态
    document.querySelectorAll('.kernel-checkbox').forEach(cb => cb.classList.remove('checked'));
    element.querySelector('.kernel-checkbox').classList.add('checked');
    
    // 显示驱动加载部分
    document.getElementById('driver-loading-section').style.display = 'block';
    document.getElementById('selected-kernel-version').textContent = version;
}

// 加载内核驱动
function loadKernelDriver() {
    const progressBar = document.getElementById('driver-progress');
    const statusText = document.getElementById('driver-status-text');
    
    progressBar.style.width = '0%';
    statusText.textContent = '加载中...';
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        progressBar.style.width = progress + '%';
        
        if (progress >= 100) {
            clearInterval(interval);
            progressBar.style.width = '100%';
            statusText.textContent = '驱动加载成功 ✓';
            
            // 显示进程选择
            document.getElementById('process-selection-section').style.display = 'block';
            document.getElementById('next-btn-2').disabled = false;
            
            // 显示内存功能警告
            document.getElementById('memory-warning').style.display = 'block';
        }
    }, 300);
}

// 选择进程
function selectProcess(element, process) {
    selectedProcess = process;
    
    // 更新选择状态
    document.querySelectorAll('.process-item').forEach(item => item.classList.remove('selected'));
    element.classList.add('selected');
    
    document.getElementById('next-btn-2').disabled = false;
    
    // 如果是Shizuku授权，设置授权成功标志
    if (selectedAuth === 'shizuku') {
        authSuccess = true;
        updateBeautySystemAccess();
    }
}

// 启用内存功能
function enableMemoryFeatures() {
    memoryEnabled = true;
    document.getElementById('memory-warning').style.display = 'none';
}

// 设置步骤3
function setupStep3() {
    if (selectedAuth === 'trial') {
        document.getElementById('trial-alert').style.display = 'block';
        
        // 试用模式下禁用所有功能，包括防护功能
        document.querySelectorAll('.feature-item').forEach(item => {
            item.classList.add('disabled');
        });
        document.querySelectorAll('.protection-feature').forEach(item => {
            item.classList.add('disabled');
        });
    } else {
        document.getElementById('trial-alert').style.display = 'none';
        document.querySelectorAll('.feature-item').forEach(item => {
            item.classList.remove('disabled');
        });
        document.querySelectorAll('.protection-feature').forEach(item => {
            item.classList.remove('disabled');
        });
    }
    
    // 如果没有启用内存功能，禁用内存相关功能
    if (!memoryEnabled) {
        document.querySelectorAll('.memory-feature').forEach(item => {
            item.classList.add('disabled');
        });
    }
}

// 更新功能状态
function updateFeatureStatus() {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    document.getElementById('next-btn-3').disabled = checkboxes.length === 0;
}

// 各种功能设置更新函数
function updateAimSensitivity(value) {
    document.getElementById('aim-sensitivity-value').textContent = value;
}

function updateWallhackDistance(value) {
    document.getElementById('wallhack-distance-value').textContent = value;
}

function updateAntibanLevel(value) {
    const levels = {low: '低级', medium: '中级', high: '高级'};
    document.getElementById('antiban-level-value').textContent = levels[value];
}

function updateEspDistance(value) {
    document.getElementById('esp-distance-value').textContent = value;
}

function updateAimassistStrength(value) {
    document.getElementById('aimassist-strength-value').textContent = value;
}

function updateItemGlowColor(value) {
    // 颜色更新逻辑
}

function updateSpeedhackMultiplier(value) {
    document.getElementById('speedhack-multiplier-value').textContent = value;
}

function updateFovValue(value) {
    document.getElementById('fov-value-text').textContent = value;
}

// 设置步骤4
function setupStep4() {
    const activeList = document.getElementById('active-features-list');
    activeList.innerHTML = '<div class="feature-group-title">已激活功能</div>';
    
    const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    checkboxes.forEach(cb => {
        const label = document.querySelector(`label[for="${cb.id}"]`).textContent;
        const item = document.createElement('div');
        item.className = 'feature-item';
        item.innerHTML = `<input type="checkbox" checked disabled> <label>${label}</label>`;
        activeList.appendChild(item);
    });
    
    if (checkboxes.length === 0) {
        activeList.innerHTML = '<p>没有激活任何功能</p>';
    }
}

// 激活功能
function activateFeatures() {
    const progressBar = document.getElementById('activation-progress');
    const statusText = document.getElementById('activation-status-text');
    const activateBtn = document.getElementById('activate-btn');
    const closeBtn = document.getElementById('close-btn');
    const finishBtn = document.getElementById('finish-btn');
    const resultDiv = document.getElementById('activation-result');
    
    progressBar.style.width = '0%';
    statusText.textContent = '初始化中...';
    activateBtn.disabled = true;
    
    let progress = 0;
    const steps = ['初始化', '连接进程', '注入代码', '应用设置', '完成'];
    let stepIndex = 0;
    
    const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress > 100) progress = 100;
        
        progressBar.style.width = progress + '%';
        statusText.textContent = steps[stepIndex] + '...';
        
        if (progress >= (stepIndex + 1) * 20 && stepIndex < steps.length - 1) {
            stepIndex++;
        }
        
        if (progress >= 100) {
            clearInterval(interval);
            statusText.textContent = '激活完成 ✓';
            
            // 显示结果
            resultDiv.style.display = 'block';
            closeBtn.style.display = 'inline-block';
            finishBtn.style.display = 'inline-block';
        }
    }, 500);
}

// 关闭所有功能
function closeAllFeatures() {
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.checked = false;
    });
    document.getElementById('activation-result').style.display = 'none';
    document.getElementById('close-btn').style.display = 'none';
    document.getElementById('finish-btn').style.display = 'none';
    document.getElementById('activation-progress').style.width = '0%';
    document.getElementById('activation-status-text').textContent = '等待激活';
    document.getElementById('activate-btn').disabled = false;
}

// 完成激活
function finishActivation() {
    alert('功能激活完成！');
    // 重置到第一步
    document.getElementById('step4').classList.remove('active');
    currentStep = 1;
    document.getElementById('step1').classList.add('active');
    
    // 重置所有选择
    selectedAuth = 'root';
    selectedKernel = '';
    selectedProcess = '';
    memoryEnabled = false;
    document.querySelectorAll('.auth-checkbox').forEach(cb => cb.classList.remove('checked'));
    document.getElementById('root-checkbox').classList.add('checked');
    document.querySelectorAll('.kernel-checkbox').forEach(cb => cb.classList.remove('checked'));
    document.querySelectorAll('.process-item').forEach(item => item.classList.remove('selected'));
    document.getElementById('next-btn').disabled = false;
    document.getElementById('next-btn-2').disabled = true;
    document.getElementById('next-btn-3').disabled = true;
}

// 更新美化系统访问权限
function updateBeautySystemAccess() {
    if (authSuccess) {
        document.getElementById('beauty-tab').classList.remove('disabled');
        document.getElementById('beauty-auth-required').style.display = 'none';
        document.getElementById('beauty-content').style.display = 'block';
        
        // 初始化武器列表和皮肤
        initWeaponList();
        initWeaponSkins();
    }
}

// 切换到辅助系统
function switchToAssistant() {
    document.querySelectorAll('.system-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.system-content').forEach(c => c.classList.remove('active'));
    
    document.querySelector('.system-tab[data-system="assistant"]').classList.add('active');
    document.getElementById('assistant-system').classList.add('active');
}

// 美化系统功能
function activateSkin(type) {
    let itemName = '';
    let skinName = '';
    
    switch(type) {
        case 'weapon':
            itemName = document.querySelector('#weapon-list .item.selected .item-name').textContent;
            skinName = document.querySelector('#weapon-skin-grid .skin-item.selected .skin-name').textContent;
            document.getElementById('weapon-skin-status').innerHTML = `已激活: <span class="activation-success">${itemName} - ${skinName}</span>`;
            break;
        case 'vehicle':
            itemName = document.querySelector('#vehicle-content .item.selected .item-name').textContent;
            skinName = document.querySelector('#vehicle-content .skin-item.selected .skin-name').textContent;
            document.getElementById('vehicle-skin-status').innerHTML = `已激活: <span class="activation-success">${itemName} - ${skinName}</span>`;
            break;
        case 'backpack':
            itemName = document.querySelector('#backpack-content .item.selected .item-name').textContent;
            skinName = document.querySelector('#backpack-content .skin-item.selected .skin-name').textContent;
            document.getElementById('backpack-skin-status').innerHTML = `已激活: <span class="activation-success">${itemName} - ${skinName}</span>`;
            break;
        case 'parachute':
            skinName = document.querySelector('#parachute-content .skin-item.selected .skin-name').textContent;
            document.getElementById('parachute-skin-status').innerHTML = `已激活: <span class="activation-success">${skinName}</span>`;
            break;
    }
}

function resetSkin(type) {
    switch(type) {
        case 'weapon':
            document.getElementById('weapon-skin-status').textContent = '当前未激活任何武器皮肤';
            break;
        case 'vehicle':
            document.getElementById('vehicle-skin-status').textContent = '当前未激活任何载具皮肤';
            break;
        case 'backpack':
            document.getElementById('backpack-skin-status').textContent = '当前未激活任何背包皮肤';
            break;
        case 'parachute':
            document.getElementById('parachute-skin-status').textContent = '当前未激活任何降落伞皮肤';
            break;
    }
}

// 武器选择交互
document.querySelectorAll('.weapon-selection .item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.weapon-selection .item').forEach(i => i.classList.remove('selected'));
        this.classList.add('selected');
    });
});

// 皮肤选择交互
document.querySelectorAll('.skin-selection .skin-item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.skin-selection .skin-item').forEach(i => i.classList.remove('selected'));
        this.classList.add('selected');
    });
});

// 载具选择交互
document.querySelectorAll('.vehicle-selection .item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.vehicle-selection .item').forEach(i => i.classList.remove('selected'));
        this.classList.add('selected');
    });
});

// 背包选择交互
document.querySelectorAll('.backpack-selection .item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.backpack-selection .item').forEach(i => i.classList.remove('selected'));
        this.classList.add('selected');
    });
});

// 分类选择交互
document.querySelectorAll('.category').forEach(category => {
    category.addEventListener('click', function() {
        document.querySelectorAll('.category').forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        
        // 如果是武器分类，更新武器列表
        if (this.closest('.weapon-selection')) {
            const category = this.getAttribute('data-category');
            const weaponList = document.getElementById('weapon-list');
            weaponList.innerHTML = '';
            
            weapons[category].forEach(weapon => {
                const item = document.createElement('div');
                item.className = 'item' + (weapon.id === weapons[category][0].id ? ' selected' : '');
                item.setAttribute('data-weapon', weapon.id);
                item.innerHTML = `
                    <div class="item-name">${weapon.name}</div>
                    <div class="item-desc">${weapon.desc}</div>
                `;
                weaponList.appendChild(item);
            });
            
            // 重新绑定事件
            document.querySelectorAll('#weapon-list .item').forEach(item => {
                item.addEventListener('click', function() {
                    document.querySelectorAll('#weapon-list .item').forEach(i => i.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
        }
    });
});

// 皮肤类型选择交互
document.querySelectorAll('.type').forEach(type => {
    type.addEventListener('click', function() {
        document.querySelectorAll('.type').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        // 如果是武器皮肤类型，更新皮肤列表
        if (this.closest('#weapon-content')) {
            const skinType = this.getAttribute('data-type');
            const skinGrid = document.getElementById('weapon-skin-grid');
            skinGrid.innerHTML = '';
            
            weaponSkins[skinType].forEach(skin => {
                const item = document.createElement('div');
                item.className = 'skin-item' + (skin.name === weaponSkins[skinType][0].name ? ' selected' : '');
                item.innerHTML = `
                    <div class="skin-preview">${skin.name}皮肤</div>
                    <div class="skin-name">${skin.name}</div>
                    <div class="skin-desc">${skin.desc}</div>
                `;
                skinGrid.appendChild(item);
            });
            
            // 重新绑定事件
            document.querySelectorAll('#weapon-skin-grid .skin-item').forEach(item => {
                item.addEventListener('click', function() {
                    document.querySelectorAll('#weapon-skin-grid .skin-item').forEach(i => i.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
        }
    });
});