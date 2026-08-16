'use client';

import Link from 'next/link';
import React from 'react';

// ============================================================
// Types
// ============================================================

interface PricingFeature {
    label: string;
    included: boolean;
}

interface PricingPlan {
    id: string;
    name: string;
    badge?: string;
    badgeType?: 'muted' | 'accent' | 'primary' | 'info' | 'success' | 'warning' | 'danger';
    price: string | number;
    priceSuffix?: string;
    description: string;
    features: PricingFeature[];
    buttonText: string;
    buttonVariant: 'accent' | 'secondary' | 'ghost';
    featured?: boolean;
}

interface ChallengeLevel {
    level: number;
    title: string;
    creditRequired: string;
    description: string;
    planBadge: string;
    badgeType: 'success' | 'warning' | 'danger';
    gradient: string;
}

interface ComparisonRow {
    label: string;
    values: {
        free: string | boolean;
        pro: string | boolean;
        expert: string | boolean;
        startup: string | boolean;
        business: string | boolean;
        enterprise: string | boolean;
    };
}

interface FAQItem {
    question: string;
    answer: string;
}

// ============================================================
// Data
// ============================================================

const individualPlans: PricingPlan[] = [
    {
        id: 'free',
        name: 'پلن رایگان',
        badge: 'مناسب برای شروع',
        badgeType: 'muted',
        price: 0,
        priceSuffix: 'تومان / ماهانه',
        description: 'برای افرادی که می‌خواهند بدون هزینه در بیزلینک فعالیت کنند.',
        features: [
            { label: 'ساخت نمایه‌ی شخصی', included: true },
            { label: 'مشاهده‌ی ۱۰ چالش در ماه', included: true },
            { label: 'ارسال ۳ پاسخ در ماه', included: true },
            { label: 'ذخیره‌ی ۱۰ کسب‌وکار', included: true },
            { label: 'دسترسی به چالش‌های ویژه', included: false },
            { label: 'پشتیبانی ویژه', included: false },
        ],
        buttonText: 'شروع رایگان',
        buttonVariant: 'secondary',
    },
    {
        id: 'pro',
        name: 'پلن حرفه‌ای',
        badge: 'مناسب برای متخصصان',
        badgeType: 'accent',
        price: '۲۹۰٬۰۰۰',
        priceSuffix: 'تومان / ماهانه',
        description: 'برای متخصصانی که می‌خواهند اعتبار حرفه‌ای خود را افزایش دهند.',
        featured: true,
        features: [
            { label: 'تمام امکانات پلن رایگان', included: true },
            { label: 'مشاهده‌ی نامحدود چالش‌ها', included: true },
            { label: 'ارسال نامحدود پاسخ', included: true },
            { label: 'نشان «متخصص تأیید شده»', included: true },
            { label: 'اولویت در نمایش پاسخ‌ها', included: true },
            { label: 'پشتیبانی سریع', included: true },
        ],
        buttonText: 'انتخاب پلن حرفه‌ای',
        buttonVariant: 'accent',
    },
    {
        id: 'expert',
        name: 'پلن متخصص',
        badge: 'برای حرفه‌ای‌ها',
        badgeType: 'primary',
        price: '۵۹۰٬۰۰۰',
        priceSuffix: 'تومان / ماهانه',
        description: 'برای متخصصان ارشد و مشاوران با تجربه‌ی بالا.',
        features: [
            { label: 'تمام امکانات پلن حرفه‌ای', included: true },
            { label: 'نشان «کارشناس برتر» ویژه', included: true },
            { label: 'دسترسی به چالش‌های VIP', included: true },
            { label: 'پنل تحلیلی پیشرفته', included: true },
            { label: 'مشاور اختصاصی', included: true },
            { label: 'معرفی به شبکه‌ی VIP', included: true },
        ],
        buttonText: 'انتخاب پلن متخصص',
        buttonVariant: 'secondary',
    },
];

const businessPlans: PricingPlan[] = [
    {
        id: 'startup',
        name: 'استارتاپی',
        badge: 'برای کسب‌وکارهای کوچک',
        badgeType: 'info',
        price: '۹۹۰٬۰۰۰',
        priceSuffix: 'تومان / ماهانه',
        description: 'مناسب برای استارتاپ‌ها و کسب‌وکارهای نوپا.',
        features: [
            { label: 'ساخت نمایه‌ی کسب‌وکار', included: true },
            { label: 'مطرح کردن ۳ چالش در ماه', included: true },
            { label: 'چالش‌های عادی (سطح ۱)', included: true },
            { label: 'نشان «تأیید شده»', included: true },
            { label: 'گزارش‌های پایه', included: true },
        ],
        buttonText: 'انتخاب پلن استارتاپی',
        buttonVariant: 'secondary',
    },
    {
        id: 'business',
        name: 'حرفه‌ای کسب‌وکار',
        badge: 'پیشنهاد ویژه',
        badgeType: 'accent',
        price: '۲٬۹۰۰٬۰۰۰',
        priceSuffix: 'تومان / ماهانه',
        description: 'محبوب‌ترین پلن برای کسب‌وکارهای در حال رشد.',
        featured: true,
        features: [
            { label: 'تمام امکانات پلن استارتاپی', included: true },
            { label: 'مطرح کردن ۱۰ چالش در ماه', included: true },
            { label: 'چالش‌های مهم (سطح ۱ و ۲)', included: true },
            { label: 'انتخاب مخاطب هدف چالش', included: true },
            { label: 'گزارش‌های تحلیلی پیشرفته', included: true },
            { label: 'پشتیبانی اولویت‌دار', included: true },
        ],
        buttonText: 'انتخاب پلن حرفه‌ای',
        buttonVariant: 'accent',
    },
    {
        id: 'enterprise',
        name: 'سازمانی',
        badge: 'برای سازمان‌های بزرگ',
        badgeType: 'primary',
        price: 'تماس بگیرید',
        priceSuffix: '',
        description: 'پلن سفارشی برای سازمان‌های بزرگ و هلدینگ‌ها.',
        features: [
            { label: 'تمام امکانات پلن حرفه‌ای', included: true },
            { label: 'چالش‌های نامحدود', included: true },
            { label: 'چالش‌های حساس (سطح ۱، ۲ و ۳)', included: true },
            { label: 'چند کاربره با نقش‌های مختلف', included: true },
            { label: 'API اختصاصی', included: true },
            { label: 'مدیر حساب اختصاصی', included: true },
        ],
        buttonText: 'تماس با فروش',
        buttonVariant: 'secondary',
    },
];

const challengeLevels: ChallengeLevel[] = [
    {
        level: 1,
        title: 'سطح عادی',
        creditRequired: 'نیاز به اعتبار +۱۰۰',
        description:
            'چالش‌های روزمره و ساده مثل مشاوره‌های عمومی، راهنمایی‌های اولیه و سؤالات متداول.',
        planBadge: 'پلن استارتاپی و بالاتر',
        badgeType: 'success',
        gradient: 'linear-gradient(135deg, #2ECC71, #27AE60)',
    },
    {
        level: 2,
        title: 'سطح مهم',
        creditRequired: 'نیاز به اعتبار +۵۰۰',
        description:
            'چالش‌های تخصصی مثل بازطراحی فرآیند، طراحی سیستم، مشاوره‌های حقوقی و مالی جدی.',
        planBadge: 'پلن حرفه‌ای و بالاتر',
        badgeType: 'warning',
        gradient: 'linear-gradient(135deg, #F39C12, #F5A623)',
    },
    {
        level: 3,
        title: 'سطح حساس',
        creditRequired: 'نیاز به اعتبار +۲٬۰۰۰',
        description:
            'چالش‌های استراتژیک و محرمانه مثل تصمیم‌گیری‌های کلان، بحران‌ها و مذاکرات حساس.',
        planBadge: 'فقط پلن سازمانی',
        badgeType: 'danger',
        gradient: 'linear-gradient(135deg, #E74C3C, #C0392B)',
    },
];

const comparisonRows: ComparisonRow[] = [
    {
        label: 'نمایه‌ی شخصی/کسب‌وکار',
        values: { free: true, pro: true, expert: true, startup: true, business: true, enterprise: true },
    },
    {
        label: 'احراز اصالت',
        values: { free: false, pro: false, expert: false, startup: true, business: true, enterprise: true },
    },
    {
        label: 'تعداد چالش در ماه',
        values: { free: '۳ پاسخ', pro: 'نامحدود', expert: 'نامحدود', startup: '۳ چالش', business: '۱۰ چالش', enterprise: 'نامحدود' },
    },
    {
        label: 'سطح چالش‌های قابل مطرح کردن',
        values: { free: '—', pro: '—', expert: '—', startup: '۱', business: '۱ و ۲', enterprise: '۱، ۲ و ۳' },
    },
    {
        label: 'انتخاب مخاطب هدف',
        values: { free: '—', pro: '—', expert: '—', startup: '—', business: true, enterprise: true },
    },
    {
        label: 'گزارش‌های تحلیلی',
        values: { free: '—', pro: 'پایه', expert: 'پیشرفته', startup: 'پایه', business: 'پیشرفته', enterprise: 'سفارشی' },
    },
    {
        label: 'پشتیبانی',
        values: { free: 'ایمیل', pro: 'سریع', expert: 'مشاور اختصاصی', startup: 'ایمیل', business: 'اولویت‌دار', enterprise: 'مدیر اختصاصی' },
    },
];

const faqItems: FAQItem[] = [
    {
        question: 'آیا می‌توانم پلنم را تغییر دهم؟',
        answer: 'بله، در هر زمان می‌توانید پلن خود را ارتقا یا تنزل دهید. تغییرات از دوره‌ی بعدی صورتحساب اعمال می‌شود.',
    },
    {
        question: 'آیا امکان لغو اشتراک وجود دارد؟',
        answer: 'بله، می‌توانید در هر زمان اشتراک خود را لغو کنید. تا پایان دوره‌ی پرداخت شده، به امکانات دسترسی دارید.',
    },
    {
        question: 'چگونه اعتبار کسب می‌کنم؟',
        answer: 'با حل موفق چالش‌ها، ارائه‌ی پاسخ‌های مفید و تأیید شدن توسط کسب‌وکارها، اعتبار شما در پلتفرم افزایش می‌یابد.',
    },
    {
        question: 'آیا برای افراد هم پلن پولی لازم است؟',
        answer: 'خیر، افراد می‌توانند با پلن رایگان به فعالیت بپردازند. پلن‌های پولی فقط برای کسب‌وکارها و متخصصان حرفه‌ای است.',
    },
];

// ============================================================
// Helper Components
// ============================================================

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={className}>
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

const CrossIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={className}>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
);

// ============================================================
// Main Components (with Next.js Link)
// ============================================================

const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="container header-inner">
                <Link href="/" className="logo">
                    <div className="logo-icon">ب</div>
                    <div className="logo-text">
                        <span>بیزلینک</span>
                        <small>ارتباط هوشمند کسب‌وکارها</small>
                    </div>
                </Link>
                <nav className="nav">
                    <Link href="/" className="nav-link">خانه</Link>
                    <Link href="/explore" className="nav-link">اکسپلور</Link>
                    <Link href="/challenges" className="nav-link">چالش‌ها</Link>
                    <Link href="/pricing" className="nav-link active">تعرفه‌ها</Link>
                    <Link href="/about" className="nav-link">درباره‌ی ما</Link>
                </nav>
                <div className="nav-actions">
                    <Link href="/login" className="btn btn-ghost btn-sm">ورود</Link>
                    <Link href="/signup" className="btn btn-accent btn-sm">ثبت‌نام</Link>
                    <button className="mobile-toggle">☰</button>
                </div>
            </div>
        </header>
    );
};

const PageHero: React.FC = () => {
    return (
        <section
            style={{
                background: 'linear-gradient(135deg, #0A2540 0%, #1E5BB8 100%)',
                color: 'white',
                padding: '80px 0',
            }}
        >
            <div className="container text-center">
                <h1 style={{ color: 'white', fontSize: '2.75rem', marginBottom: 16 }}>
                    تعرفه‌های <span style={{ color: 'var(--color-accent)' }}>بیزلینک</span>
                </h1>
                <p
                    style={{
                        color: 'rgba(255,255,255,0.85)',
                        fontSize: '1.1rem',
                        maxWidth: 600,
                        margin: '0 auto 32px',
                    }}
                >
                    پلن مناسب کسب‌وکارت رو انتخاب کن. از پلن رایگان برای افراد تا پلن‌های حرفه‌ای برای
                    کسب‌وکارهای بزرگ.
                </p>
                <div
                    style={{
                        display: 'inline-flex',
                        background: 'rgba(255,255,255,0.15)',
                        borderRadius: 100,
                        padding: 4,
                    }}
                >
                    <button
                        className="btn btn-sm"
                        style={{ background: 'white', color: 'var(--color-primary)' }}
                    >
                        ماهانه
                    </button>
                    <button className="btn btn-sm" style={{ background: 'transparent', color: 'white' }}>
                        سالانه{' '}
                        <span className="badge badge-accent" style={{ marginRight: 4 }}>
                            ۲۰٪ تخفیف
                        </span>
                    </button>
                </div>
            </div>
        </section>
    );
};

const PricingCard: React.FC<{ plan: PricingPlan }> = ({ plan }) => {
    const isFeatured = plan.featured || false;

    return (
        <div className={`pricing-card ${isFeatured ? 'featured' : ''}`}>
            {isFeatured && <div className="pricing-badge">محبوب‌ترین</div>}
            <div className="pricing-name">{plan.name}</div>
            <div style={{ marginBottom: 16 }}>
                <span className={`badge badge-${plan.badgeType || 'muted'}`}>{plan.badge}</span>
            </div>
            <div className="pricing-price">
                {typeof plan.price === 'number' ? `${plan.price.toLocaleString()}` : plan.price}
                {plan.priceSuffix && (
                    <small style={{ color: isFeatured ? 'rgba(255,255,255,0.7)' : 'var(--color-text-muted)' }}>
                        {' '}
                        / {plan.priceSuffix}
                    </small>
                )}
            </div>
            <p
                className="text-muted"
                style={{
                    fontSize: '0.9rem',
                    marginBottom: 24,
                    color: isFeatured ? 'rgba(255,255,255,0.85)' : undefined,
                }}
            >
                {plan.description}
            </p>
            <div className="pricing-features">
                {plan.features.map((feature, idx) => (
                    <div
                        key={idx}
                        className="pricing-feature"
                        style={!feature.included ? { opacity: 0.4 } : undefined}
                    >
                        {feature.included ? <CheckIcon /> : <CrossIcon />}
                        <span>{feature.label}</span>
                    </div>
                ))}
            </div>
            <Link
                href="/signup"
                className={`btn btn-${plan.buttonVariant} btn-block btn-lg`}
                style={{ marginTop: 'auto' }}
            >
                {plan.buttonText}
            </Link>
        </div>
    );
};

const PricingGrid: React.FC<{ plans: PricingPlan[]; title: string; subtitle: string; description: string }> = ({
    plans,
    title,
    subtitle,
    description,
}) => {
    return (
        <section className="section">
            <div className="container">
                <div className="section-header">
                    <span className="eyebrow">{title}</span>
                    <h2>{subtitle}</h2>
                    <p>{description}</p>
                </div>
                <div className="pricing-grid">
                    {plans.map((plan) => (
                        <PricingCard key={plan.id} plan={plan} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const ChallengeLevels: React.FC = () => {
    return (
        <section className="section">
            <div className="container">
                <div className="section-header">
                    <span className="eyebrow">سطح‌بندی چالش‌ها</span>
                    <h2>چالش‌ها بر اساس اهمیت دسته‌بندی می‌شوند</h2>
                    <p>هر چالش یک سطح اهمیت دارد. هرچه سطح بالاتر، اعتبار بیشتری برای مطرح کردن نیاز دارید.</p>
                </div>
                <div className="grid grid-3">
                    {challengeLevels.map((level) => (
                        <div className="card" key={level.level}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                                <div
                                    className="avatar avatar-md"
                                    style={{ background: level.gradient, color: 'white' }}
                                >
                                    {level.level}
                                </div>
                                <div>
                                    <h4 style={{ margin: 0 }}>{level.title}</h4>
                                    <span className="text-muted" style={{ fontSize: '0.85rem' }}>
                                        {level.creditRequired}
                                    </span>
                                </div>
                            </div>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                                {level.description}
                            </p>
                            <div style={{ marginTop: 16 }}>
                                <span className={`badge badge-${level.badgeType}`}>{level.planBadge}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ComparisonTable: React.FC = () => {
    const renderCellValue = (value: string | boolean) => {
        if (typeof value === 'boolean') {
            return value ? '✓' : '—';
        }
        return value;
    };

    return (
        <section className="section" style={{ background: 'white' }}>
            <div className="container">
                <div className="section-header">
                    <span className="eyebrow">مقایسه‌ی پلن‌ها</span>
                    <h2>جزئیات بیشتر</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 800 }}>
                        <thead>
                            <tr style={{ background: 'var(--color-bg)', borderBottom: '2px solid var(--color-border)' }}>
                                <th style={{ padding: 16, textAlign: 'right' }}>ویژگی</th>
                                <th style={{ padding: 16, textAlign: 'center' }}>رایگان</th>
                                <th style={{ padding: 16, textAlign: 'center', color: 'var(--color-accent)' }}>
                                    حرفه‌ای
                                </th>
                                <th style={{ padding: 16, textAlign: 'center' }}>متخصص</th>
                                <th style={{ padding: 16, textAlign: 'center' }}>استارتاپی</th>
                                <th style={{ padding: 16, textAlign: 'center', color: 'var(--color-accent)' }}>
                                    حرفه‌ای
                                </th>
                                <th style={{ padding: 16, textAlign: 'center' }}>سازمانی</th>
                            </tr>
                        </thead>
                        <tbody>
                            {comparisonRows.map((row, idx) => (
                                <tr
                                    key={idx}
                                    style={{
                                        borderBottom: '1px solid var(--color-border-light)',
                                    }}
                                >
                                    <td style={{ padding: 14 }}>{row.label}</td>
                                    <td style={{ padding: 14, textAlign: 'center' }}>
                                        {renderCellValue(row.values.free)}
                                    </td>
                                    <td style={{ padding: 14, textAlign: 'center' }}>
                                        {renderCellValue(row.values.pro)}
                                    </td>
                                    <td style={{ padding: 14, textAlign: 'center' }}>
                                        {renderCellValue(row.values.expert)}
                                    </td>
                                    <td style={{ padding: 14, textAlign: 'center' }}>
                                        {renderCellValue(row.values.startup)}
                                    </td>
                                    <td style={{ padding: 14, textAlign: 'center' }}>
                                        {renderCellValue(row.values.business)}
                                    </td>
                                    <td style={{ padding: 14, textAlign: 'center' }}>
                                        {renderCellValue(row.values.enterprise)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
};

const FAQ: React.FC = () => {
    return (
        <section className="section">
            <div className="container">
                <div className="section-header">
                    <span className="eyebrow">سوالات متداول</span>
                    <h2>سوالات رایج درباره‌ی تعرفه‌ها</h2>
                </div>
                <div className="grid grid-2">
                    {faqItems.map((item, idx) => (
                        <div className="card" key={idx}>
                            <h4>{item.question}</h4>
                            <p className="text-muted">{item.answer}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const CTA: React.FC = () => {
    return (
        <section className="section">
            <div className="container">
                <div className="cta-section">
                    <h2>آماده‌اید شروع کنید؟</h2>
                    <p>همین الان ثبت‌نام کنید و اولین قدم رو برای رشد کسب‌وکارتون بردارید.</p>
                    <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link href="/signup" className="btn btn-accent btn-lg">
                            ثبت‌نام رایگان
                        </Link>
                        <Link
                            href="#"
                            className="btn btn-secondary btn-lg"
                            style={{
                                background: 'rgba(255,255,255,0.1)',
                                color: 'white',
                                borderColor: 'rgba(255,255,255,0.3)',
                            }}
                        >
                            مشاوره‌ی رایگان
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <div className="logo" style={{ color: 'white' }}>
                            <div className="logo-icon">ب</div>
                            <div className="logo-text">
                                <span style={{ color: 'white' }}>بیزلینک</span>
                                <small style={{ color: 'rgba(255,255,255,0.6)' }}>
                                    ارتباط هوشمند کسب‌وکارها
                                </small>
                            </div>
                        </div>
                        <p>بیزلینک بزرگ‌ترین شبکه‌ی ارتباطی کسب‌وکارها در ایران.</p>
                        <div className="footer-social">
                            <a href="#">📷</a>
                            <a href="#">✈️</a>
                            <a href="#">💼</a>
                            <a href="#">🐦</a>
                        </div>
                    </div>
                    <div>
                        <h4>محصول</h4>
                        <div className="footer-links">
                            <Link href="/explore">اکسپلور کسب‌وکارها</Link>
                            <Link href="/challenges">چالش‌ها</Link>
                            <Link href="/pricing">تعرفه‌ها</Link>
                            <Link href="#">وبلاگ</Link>
                        </div>
                    </div>
                    <div>
                        <h4>شرکت</h4>
                        <div className="footer-links">
                            <Link href="/about">درباره‌ی ما</Link>
                            <Link href="#">تماس با ما</Link>
                            <Link href="#">فرصت‌های شغلی</Link>
                            <Link href="#">قوانین و مقررات</Link>
                        </div>
                    </div>
                    <div>
                        <h4>پشتیبانی</h4>
                        <div className="footer-links">
                            <Link href="#">مرکز راهنما</Link>
                            <Link href="#">سوالات متداول</Link>
                            <Link href="#">حریم خصوصی</Link>
                            <Link href="#">گزارش مشکل</Link>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© ۱۴۰۵ بیزلینک. تمامی حقوق محفوظ است.</p>
                </div>
            </div>
        </footer>
    );
};

// ============================================================
// Main Page Component (export default)
// ============================================================

const PricingPage: React.FC = () => {
    return (
        <div lang="fa" dir="rtl">
            <Header />
            <PageHero />
            <PricingGrid
                title="پلن‌های افراد"
                subtitle="برای متخصصان و فریلنسرها"
                description="اگر به‌عنوان فرد متخصص یا فریلنسر می‌خواهید در بیزلینک فعالیت کنید، پلن رایگان برای شما کافیه."
                plans={individualPlans}
            />
            <PricingGrid
                title="پلن‌های کسب‌وکارها"
                subtitle="برای صاحبان کسب‌وکارها"
                description="اگر صاحب کسب‌وکاری هستید و می‌خواهید نمایه‌ی حرفه‌ای داشته باشید و چالش‌های بیشتری مطرح کنید، پلن‌های زیر برای شماست."
                plans={businessPlans}
            />
            <ChallengeLevels />
            <ComparisonTable />
            <FAQ />
            <CTA />
            <Footer />
        </div>
    );
};

export default PricingPage;