/**
 * نظام المصادقة وإدارة المستخدمين
 * @version 1.0.0
 */

const Auth = {
    // المفاتيح المستخدمة في localStorage
    KEYS: {
        USER: 'sc_current_user',
        SESSION: 'sc_session'
    },
    
    /**
     * الحصول على المستخدم الحالي
     * @returns {Object|null} بيانات المستخدم أو null
     */
    getCurrentUser: function() {
        try {
            const userData = localStorage.getItem(this.KEYS.USER);
            return userData ? JSON.parse(userData) : null;
        } catch (error) {
            console.error('خطأ في قراءة بيانات المستخدم:', error);
            return null;
        }
    },
    
    /**
     * حفظ المستخدم الحالي
     * @param {Object} user - بيانات المستخدم
     * @returns {boolean} نجاح العملية
     */
    setCurrentUser: function(user) {
        try {
            // إضافة معلومات الجلسة
            user.loginTime = new Date().toISOString();
            user.sessionId = this.generateSessionId();
            
            localStorage.setItem(this.KEYS.USER, JSON.stringify(user));
            localStorage.setItem(this.KEYS.SESSION, user.sessionId);
            
            return true;
        } catch (error) {
            console.error('خطأ في حفظ بيانات المستخدم:', error);
            return false;
        }
    },
    
    /**
     * تسجيل الخروج
     */
    logout: function() {
        try {
            localStorage.removeItem(this.KEYS.USER);
            localStorage.removeItem(this.KEYS.SESSION);
            window.location.href = "../index.html";
            return true;
        } catch (error) {
            console.error('خطأ في تسجيل الخروج:', error);
            return false;
        }
    },
    
    /**
     * التحقق من صلاحية المستخدم
     * @param {string} permission - الصلاحية المطلوبة
     * @returns {boolean} هل لديه الصلاحية
     */
    hasPermission: function(permission) {
        const user = this.getCurrentUser();
        
        if (!user) return false;
        if (user.role === 'owner') return true;
        if (user.role === 'admin' && user.permissions) {
            return user.permissions.includes(permission);
        }
        return false;
    },
    
    /**
     * التحقق من تسجيل الدخول
     * @param {string} requiredRole - الدور المطلوب
     * @returns {boolean} هل مسجل الدخول
     */
    requireAuth: function(requiredRole = null) {
        const user = this.getCurrentUser();
        
        if (!user) {
            window.location.href = "../index.html";
            return false;
        }
        
        if (requiredRole && user.role !== requiredRole) {
            alert('⚠️ ليس لديك صلاحية الوصول إلى هذه الصفحة');
            
            if (user.role === 'owner') {
                window.location.href = "owner-dashboard.html";
            } else if (user.role === 'admin') {
                window.location.href = "dashboard.html";
            } else {
                window.location.href = "../index.html";
            }
            
            return false;
        }
        
        return true;
    },
    
    /**
     * تحديث بيانات المستخدم
     * @param {Object} updates - التحديثات
     * @returns {Object|null} المستخدم المحدث
     */
    updateUser: function(updates) {
        const user = this.getCurrentUser();
        if (user) {
            const updatedUser = { ...user, ...updates };
            this.setCurrentUser(updatedUser);
            return updatedUser;
        }
        return null;
    },
    
    /**
     * التحقق من أن المستخدم مالك
     * @returns {boolean}
     */
    isOwner: function() {
        const user = this.getCurrentUser();
        return user && user.role === 'owner';
    },
    
    /**
     * التحقق من أن المستخدم مشرف
     * @returns {boolean}
     */
    isAdmin: function() {
        const user = this.getCurrentUser();
        return user && user.role === 'admin';
    },
    
    /**
     * الحصول على اسم المستخدم
     * @returns {string}
     */
    getUserName: function() {
        const user = this.getCurrentUser();
        return user ? user.name : 'زائر';
    },
    
    /**
     * توليد معرف جلسة فريد
     * @returns {string}
     */
    generateSessionId: function() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },
    
    /**
     * التحقق من صحة الجلسة
     * @returns {boolean}
     */
    validateSession: function() {
        const user = this.getCurrentUser();
        const sessionId = localStorage.getItem(this.KEYS.SESSION);
        
        return user && sessionId && user.sessionId === sessionId;
    }
};

// دوال مساعدة للاستخدام السريع
function getCurrentUser() {
    return Auth.getCurrentUser();
}

function setCurrentUser(user) {
    return Auth.setCurrentUser(user);
}

function logout() {
    return Auth.logout();
}

function hasPermission(permission) {
    return Auth.hasPermission(permission);
}

function requireAuth(role = null) {
    return Auth.requireAuth(role);
}

function isOwner() {
    return Auth.isOwner();
}

function isAdmin() {
    return Auth.isAdmin();
}

function getUserName() {
    return Auth.getUserName();
}