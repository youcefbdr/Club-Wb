/**
 * قاعدة البيانات المحلية
 * @version 1.0.0
 */

const Database = {
    // بادئة المفاتيح لتجنب التعارض
    PREFIX: 'sc_',
    
    // المفاتيح المستخدمة
    KEYS: {
        PROJECTS: 'sc_projects',
        ADMINS: 'sc_admins',
        COMMENTS: 'sc_comments',
        ACTIVITIES: 'sc_activities',
        RATINGS: 'sc_ratings',
        SITE_REVIEWS: 'sc_site_reviews',
        INITIALIZED: 'sc_initialized'
    },
    
    /**
     * تهيئة قاعدة البيانات
     */
    initialize: function() {
        try {
            if (!this.isLocalStorageSupported()) {
                console.error('المتصفح لا يدعم localStorage');
                return false;
            }
            
            if (!localStorage.getItem(this.KEYS.INITIALIZED)) {
                localStorage.setItem(this.KEYS.INITIALIZED, 'true');
                
                // إنشاء الجداول الفارغة
                localStorage.setItem(this.KEYS.PROJECTS, JSON.stringify([]));
                localStorage.setItem(this.KEYS.ADMINS, JSON.stringify([]));
                localStorage.setItem(this.KEYS.COMMENTS, JSON.stringify([]));
                localStorage.setItem(this.KEYS.ACTIVITIES, JSON.stringify([]));
                localStorage.setItem(this.KEYS.RATINGS, JSON.stringify([]));
                localStorage.setItem(this.KEYS.SITE_REVIEWS, JSON.stringify([]));
                
                // إضافة بيانات تجريبية
                this.addSampleData();
                
                console.log('✅ تم تهيئة قاعدة البيانات بنجاح');
            }
            
            return true;
        } catch (error) {
            console.error('❌ خطأ في تهيئة قاعدة البيانات:', error);
            return false;
        }
    },
    
    /**
     * إضافة بيانات تجريبية
     */
    addSampleData: function() {
        // أنشطة تجريبية مع صور
        const sampleActivities = [
            {
                id: 1,
                title: "ملتقى المبتكرين السنوي",
                description: "ملتقى يجمع المبتكرين والمطورين لعرض أحدث المشاريع وتبادل الخبرات. يشمل ورش عمل ومحاضرات من خبراء في المجال.",
                date: new Date(Date.now() + 86400000 * 7).toISOString(),
                location: "قاعة المؤتمرات - الجامعة",
                image: null,
                featured: true,
                createdAt: new Date().toISOString(),
                comments: [],
                ratings: []
            },
            {
                id: 2,
                title: "ورشة عمل: أساسيات الذكاء الاصطناعي",
                description: "ورشة تدريبية مكثفة حول أساسيات الذكاء الاصطناعي وتطبيقاته. مناسبة للمبتدئين والمهتمين بالمجال.",
                date: new Date(Date.now() + 86400000 * 14).toISOString(),
                location: "معمل الحاسوب - كلية العلوم",
                image: null,
                featured: true,
                createdAt: new Date().toISOString(),
                comments: [],
                ratings: []
            },
            {
                id: 3,
                title: "مسابقة البرمجة الجامعية",
                description: "مسابقة في حل المشكلات البرمجية لطلاب الجامعات. فرصة لاختبار المهارات والفوز بجوائز قيمة.",
                date: new Date(Date.now() + 86400000 * 21).toISOString(),
                location: "مبنى تقنية المعلومات",
                image: null,
                featured: true,
                createdAt: new Date().toISOString(),
                comments: [],
                ratings: []
            }
        ];
        
        localStorage.setItem(this.KEYS.ACTIVITIES, JSON.stringify(sampleActivities));
        
        // تقييمات تجريبية للموقع
        const sampleSiteReviews = [
            {
                id: 1,
                author: "أحمد محمد",
                rating: 5,
                text: "موقع رائع ومنظم جداً، سهل الاستخدام وبه محتوى ممتاز",
                date: new Date().toISOString()
            },
            {
                id: 2,
                author: "سارة الأحمد",
                rating: 4,
                text: "تجربة جميلة، لكن أتمنى إضافة المزيد من الفعاليات",
                date: new Date().toISOString()
            }
        ];
        
        localStorage.setItem(this.KEYS.SITE_REVIEWS, JSON.stringify(sampleSiteReviews));
        
        // مشرف تجريبي
        const sampleAdmins = [
            {
                id: 1,
                name: "أحمد محمد",
                email: "admin@example.com",
                password: "admin123",
                secretCode: "ADM123",
                loginCode: "ADM-" + Date.now().toString(36).toUpperCase(),
                permissions: ["projects", "comments", "activities"],
                active: true,
                createdAt: new Date().toISOString()
            }
        ];
        
        localStorage.setItem(this.KEYS.ADMINS, JSON.stringify(sampleAdmins));
        
        // مشاريع تجريبية
        const sampleProjects = [
            {
                id: 1,
                title: "منصة النادي العلمي",
                description: "منصة متكاملة لإدارة المشاريع العلمية والفعاليات والأنشطة، تتيح للأعضاء التعاون وتبادل الخبرات.",
                category: "تطوير ويب",
                image: null,
                featured: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: 2,
                title: "روبوت المساعد الذكي",
                description: "روبوت ذكي يعمل بالذكاء الاصطناعي للمساعدة في المهام المكتبية والتنظيمية.",
                category: "روبوتات",
                image: null,
                featured: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }
        ];
        
        localStorage.setItem(this.KEYS.PROJECTS, JSON.stringify(sampleProjects));
    },
    
    /**
     * التحقق من دعم localStorage
     */
    isLocalStorageSupported: function() {
        try {
            const testKey = 'test';
            localStorage.setItem(testKey, testKey);
            localStorage.removeItem(testKey);
            return true;
        } catch (e) {
            return false;
        }
    },
    
    // ==================== إدارة المشاريع ====================
    
    getProjects: function() {
        try {
            return JSON.parse(localStorage.getItem(this.KEYS.PROJECTS) || '[]');
        } catch (error) {
            console.error('خطأ في قراءة المشاريع:', error);
            return [];
        }
    },
    
    getProject: function(id) {
        const projects = this.getProjects();
        return projects.find(p => p.id === id) || null;
    },
    
    addProject: function(project) {
        try {
            const projects = this.getProjects();
            project.id = Date.now();
            project.createdAt = new Date().toISOString();
            project.updatedAt = new Date().toISOString();
            projects.push(project);
            localStorage.setItem(this.KEYS.PROJECTS, JSON.stringify(projects));
            return project;
        } catch (error) {
            console.error('خطأ في إضافة المشروع:', error);
            return null;
        }
    },
    
    updateProject: function(id, updates) {
        try {
            const projects = this.getProjects();
            const index = projects.findIndex(p => p.id === id);
            if (index === -1) return false;
            projects[index] = { ...projects[index], ...updates, updatedAt: new Date().toISOString() };
            localStorage.setItem(this.KEYS.PROJECTS, JSON.stringify(projects));
            return true;
        } catch (error) {
            console.error('خطأ في تحديث المشروع:', error);
            return false;
        }
    },
    
    deleteProject: function(id) {
        try {
            const projects = this.getProjects();
            const filtered = projects.filter(p => p.id !== id);
            localStorage.setItem(this.KEYS.PROJECTS, JSON.stringify(filtered));
            return true;
        } catch (error) {
            console.error('خطأ في حذف المشروع:', error);
            return false;
        }
    },
    
    // ==================== إدارة المشرفين ====================
    
    getAdmins: function() {
        try {
            return JSON.parse(localStorage.getItem(this.KEYS.ADMINS) || '[]');
        } catch (error) {
            console.error('خطأ في قراءة المشرفين:', error);
            return [];
        }
    },
    
    getAdmin: function(id) {
        const admins = this.getAdmins();
        return admins.find(a => a.id === id) || null;
    },
    
    addAdmin: function(admin) {
        try {
            const admins = this.getAdmins();
            if (admins.some(a => a.email === admin.email)) {
                throw new Error('البريد الإلكتروني مستخدم بالفعل');
            }
            admin.id = Date.now();
            admin.active = true;
            admin.createdAt = new Date().toISOString();
            if (!admin.secretCode) {
                admin.secretCode = this.generateSecretCode();
            }
            if (!admin.loginCode) {
                admin.loginCode = 'ADM-' + Date.now().toString(36).toUpperCase();
            }
            admins.push(admin);
            localStorage.setItem(this.KEYS.ADMINS, JSON.stringify(admins));
            return admin;
        } catch (error) {
            console.error('خطأ في إضافة المشرف:', error);
            return null;
        }
    },
    
    updateAdmin: function(id, updates) {
        try {
            const admins = this.getAdmins();
            const index = admins.findIndex(a => a.id === id);
            if (index === -1) return false;
            admins[index] = { ...admins[index], ...updates, updatedAt: new Date().toISOString() };
            localStorage.setItem(this.KEYS.ADMINS, JSON.stringify(admins));
            return true;
        } catch (error) {
            console.error('خطأ في تحديث المشرف:', error);
            return false;
        }
    },
    
    deleteAdmin: function(id) {
        try {
            const admins = this.getAdmins();
            const filtered = admins.filter(a => a.id !== id);
            localStorage.setItem(this.KEYS.ADMINS, JSON.stringify(filtered));
            return true;
        } catch (error) {
            console.error('خطأ في حذف المشرف:', error);
            return false;
        }
    },
    
    authenticate: function(email, password) {
        const admins = this.getAdmins();
        return admins.find(a => a.email === email && a.password === password && a.active);
    },
    
    authenticateByCode: function(code) {
        const admins = this.getAdmins();
        return admins.find(a => (a.secretCode === code || a.loginCode === code) && a.active);
    },
    
    // ==================== إدارة الأنشطة مع الصور ====================
    
    getActivities: function() {
        try {
            return JSON.parse(localStorage.getItem(this.KEYS.ACTIVITIES) || '[]');
        } catch (error) {
            console.error('خطأ في قراءة الأنشطة:', error);
            return [];
        }
    },
    
    getActivity: function(id) {
        const activities = this.getActivities();
        return activities.find(a => a.id === id) || null;
    },
    
    addActivity: function(activity) {
        try {
            const activities = this.getActivities();
            activity.id = Date.now();
            activity.createdAt = new Date().toISOString();
            activity.comments = activity.comments || [];
            activity.ratings = activity.ratings || [];
            activities.push(activity);
            localStorage.setItem(this.KEYS.ACTIVITIES, JSON.stringify(activities));
            return activity;
        } catch (error) {
            console.error('خطأ في إضافة النشاط:', error);
            return null;
        }
    },
    
    deleteActivity: function(id) {
        try {
            const activities = this.getActivities();
            const filtered = activities.filter(a => a.id !== id);
            localStorage.setItem(this.KEYS.ACTIVITIES, JSON.stringify(filtered));
            return true;
        } catch (error) {
            console.error('خطأ في حذف النشاط:', error);
            return false;
        }
    },
    
    /**
     * حفظ صورة النشاط (تخزين كـ Base64)
     */
    saveActivityImage: function(activityId, file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const activities = this.getActivities();
                    const index = activities.findIndex(a => a.id === activityId);
                    if (index !== -1) {
                        activities[index].image = e.target.result;
                        activities[index].updatedAt = new Date().toISOString();
                        localStorage.setItem(this.KEYS.ACTIVITIES, JSON.stringify(activities));
                        resolve(e.target.result);
                    } else {
                        reject(new Error('النشاط غير موجود'));
                    }
                } catch (error) {
                    reject(error);
                }
            };
            reader.onerror = (error) => reject(error);
            reader.readAsDataURL(file);
        });
    },
    
    // ==================== تعليقات الأنشطة ====================
    
    addActivityComment: function(activityId, comment) {
        try {
            const activities = this.getActivities();
            const index = activities.findIndex(a => a.id === activityId);
            if (index === -1) return null;
            
            comment.id = Date.now();
            comment.activityId = activityId;
            comment.createdAt = new Date().toISOString();
            comment.status = 'approved';
            
            if (!activities[index].comments) {
                activities[index].comments = [];
            }
            
            activities[index].comments.push(comment);
            localStorage.setItem(this.KEYS.ACTIVITIES, JSON.stringify(activities));
            return comment;
        } catch (error) {
            console.error('خطأ في إضافة تعليق النشاط:', error);
            return null;
        }
    },
    
    getActivityComments: function(activityId) {
        try {
            const activities = this.getActivities();
            const activity = activities.find(a => a.id === activityId);
            return activity ? (activity.comments || []) : [];
        } catch (error) {
            console.error('خطأ في قراءة تعليقات النشاط:', error);
            return [];
        }
    },
    
    deleteActivityComment: function(activityId, commentId) {
        try {
            const activities = this.getActivities();
            const activityIndex = activities.findIndex(a => a.id === activityId);
            if (activityIndex === -1) return false;
            
            activities[activityIndex].comments = (activities[activityIndex].comments || []).filter(c => c.id !== commentId);
            localStorage.setItem(this.KEYS.ACTIVITIES, JSON.stringify(activities));
            return true;
        } catch (error) {
            console.error('خطأ في حذف تعليق النشاط:', error);
            return false;
        }
    },
    
    // ==================== تقييمات الأنشطة (نجوم) ====================
    
    addActivityRating: function(activityId, rating) {
        try {
            const activities = this.getActivities();
            const index = activities.findIndex(a => a.id === activityId);
            if (index === -1) return null;
            
            rating.id = Date.now();
            rating.activityId = activityId;
            rating.createdAt = new Date().toISOString();
            
            if (!activities[index].ratings) {
                activities[index].ratings = [];
            }
            
            activities[index].ratings.push(rating);
            localStorage.setItem(this.KEYS.ACTIVITIES, JSON.stringify(activities));
            return rating;
        } catch (error) {
            console.error('خطأ في إضافة تقييم النشاط:', error);
            return null;
        }
    },
    
    getActivityRatings: function(activityId) {
        try {
            const activities = this.getActivities();
            const activity = activities.find(a => a.id === activityId);
            return activity ? (activity.ratings || []) : [];
        } catch (error) {
            console.error('خطأ في قراءة تقييمات النشاط:', error);
            return [];
        }
    },
    
    getActivityAverageRating: function(activityId) {
        const ratings = this.getActivityRatings(activityId);
        if (ratings.length === 0) return 0;
        const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
        return (sum / ratings.length).toFixed(1);
    },
    
    // ==================== تقييمات الموقع ====================
    
    getSiteReviews: function() {
        try {
            return JSON.parse(localStorage.getItem(this.KEYS.SITE_REVIEWS) || '[]');
        } catch (error) {
            console.error('خطأ في قراءة تقييمات الموقع:', error);
            return [];
        }
    },
    
    addSiteReview: function(review) {
        try {
            const reviews = this.getSiteReviews();
            review.id = Date.now();
            review.date = new Date().toISOString();
            reviews.push(review);
            localStorage.setItem(this.KEYS.SITE_REVIEWS, JSON.stringify(reviews));
            return review;
        } catch (error) {
            console.error('خطأ في إضافة تقييم الموقع:', error);
            return null;
        }
    },
    
    getSiteAverageRating: function() {
        const reviews = this.getSiteReviews();
        if (reviews.length === 0) return 0;
        const sum = reviews.reduce((acc, curr) => acc + curr.rating, 0);
        return (sum / reviews.length).toFixed(1);
    },
    
    deleteSiteReview: function(id) {
        try {
            const reviews = this.getSiteReviews();
            const filtered = reviews.filter(r => r.id !== id);
            localStorage.setItem(this.KEYS.SITE_REVIEWS, JSON.stringify(filtered));
            return true;
        } catch (error) {
            console.error('خطأ في حذف تقييم الموقع:', error);
            return false;
        }
    },
    
    // ==================== دوال مساعدة ====================
    
    generateSecretCode: function() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let code = '';
        for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    },
    
    clearDatabase: function() {
        try {
            localStorage.removeItem(this.KEYS.PROJECTS);
            localStorage.removeItem(this.KEYS.ADMINS);
            localStorage.removeItem(this.KEYS.COMMENTS);
            localStorage.removeItem(this.KEYS.ACTIVITIES);
            localStorage.removeItem(this.KEYS.RATINGS);
            localStorage.removeItem(this.KEYS.SITE_REVIEWS);
            localStorage.removeItem(this.KEYS.INITIALIZED);
            localStorage.removeItem('sc_current_user');
            localStorage.removeItem('sc_session');
            console.log('✅ تم مسح قاعدة البيانات');
            return true;
        } catch (error) {
            console.error('خطأ في مسح قاعدة البيانات:', error);
            return false;
        }
    }
};

// ==================== دوال واجهة عامة ====================

function initializeDB() {
    return Database.initialize();
}

function getProjects() { return Database.getProjects(); }
function getAdmins() { return Database.getAdmins(); }
function getActivities() { return Database.getActivities(); }
function getSiteReviews() { return Database.getSiteReviews(); }

function addProject(project) { return Database.addProject(project); }
function addAdmin(admin) { return Database.addAdmin(admin); }
function addActivity(activity) { return Database.addActivity(activity); }
function addSiteReview(review) { return Database.addSiteReview(review); }

function saveActivityImage(activityId, file) { return Database.saveActivityImage(activityId, file); }
function addActivityComment(activityId, comment) { return Database.addActivityComment(activityId, comment); }
function getActivityComments(activityId) { return Database.getActivityComments(activityId); }
function deleteActivityComment(activityId, commentId) { return Database.deleteActivityComment(activityId, commentId); }
function addActivityRating(activityId, rating) { return Database.addActivityRating(activityId, rating); }
function getActivityRatings(activityId) { return Database.getActivityRatings(activityId); }
function getActivityAverageRating(activityId) { return Database.getActivityAverageRating(activityId); }
function getSiteAverageRating() { return Database.getSiteAverageRating(); }
function deleteSiteReview(id) { return Database.deleteSiteReview(id); }