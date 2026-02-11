/**
 * نظام المصادقة وإدارة المستخدمين
 * نظام آمن لإدارة الدخول والخروج والصلاحيات
 */

// إدارة حالة المستخدم الحالي
const Auth = {
    // الحصول على بيانات المستخدم الحالي
    getCurrentUser: function() {
        try {
            const userData = localStorage.getItem('currentUser');
            return userData ? JSON.parse(userData) : null;
        } catch (error) {
            console.error('خطأ في قراءة بيانات المستخدم:', error);
            return null;
        }
    },
    
    // حفظ بيانات المستخدم الحالي
    setCurrentUser: function(user) {
        try {
            localStorage.setItem('currentUser', JSON.stringify(user));
            return true;
        } catch (error) {
            console.error('خطأ في حفظ بيانات المستخدم:', error);
            return false;
        }
    },
    
    // تسجيل الخروج
    logout: function() {
        try {
            localStorage.removeItem('currentUser');
            window.location.href = "../index.html";
        } catch (error) {
            console.error('خطأ في تسجيل الخروج:', error);
        }
    },
    
    // التحقق من صلاحيات المستخدم
    hasPermission: function(permission) {
        const user = this.getCurrentUser();
        
        if (!user) {
            return false;
        }
        
        // المالك لديه جميع الصلاحيات
        if (user.role === 'owner') {
            return true;
        }
        
        // المشرفين لديهم صلاحيات محددة
        if (user.role === 'admin') {
            return user.permissions && user.permissions.includes(permission);
        }
        
        // الزوار لا يملكون صلاحيات
        return false;
    },
    
    // التحقق من تسجيل الدخول
    requireAuth: function(role = null) {
        const user = this.getCurrentUser();
        
        // إذا لم يكن هناك مستخدم مسجل
        if (!user) {
            window.location.href = "../index.html";
            return false;
        }
        
        // إذا كان هناك شرط دور محدد
        if (role && user.role !== role) {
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
    
    // تحديث بيانات المستخدم
    updateUser: function(updates) {
        const user = this.getCurrentUser();
        if (user) {
            const updatedUser = { ...user, ...updates };
            this.setCurrentUser(updatedUser);
            return updatedUser;
        }
        return null;
    },
    
    // التحقق من أن المستخدم هو المالك
    isOwner: function() {
        const user = this.getCurrentUser();
        return user && user.role === 'owner';
    },
    
    // التحقق من أن المستخدم هو مشرف
    isAdmin: function() {
        const user = this.getCurrentUser();
        return user && user.role === 'admin';
    },
    
    // الحصول على اسم المستخدم
    getUserName: function() {
        const user = this.getCurrentUser();
        return user ? user.name : 'زائر';
    }
};

// دوال مساعدة عامة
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

function updateUser(updates) {
    return Auth.updateUser(updates);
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

// تصدير الدوال للاستخدام
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Auth;
}