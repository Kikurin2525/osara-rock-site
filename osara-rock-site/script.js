document.addEventListener('DOMContentLoaded', function() {
    // 要素の取得
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.header');
    
    // ハンバーガーメニューの開閉
    let isMenuOpen = false;
    
    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        
        if (isMenuOpen) {
            // メニューを開く
            nav.style.display = 'block';
            nav.style.position = 'absolute';
            nav.style.top = '100%';
            nav.style.left = '0';
            nav.style.right = '0';
            nav.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            nav.style.backdropFilter = 'blur(10px)';
            nav.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            nav.style.padding = '20px';
            nav.style.zIndex = '999';
            
            // ナビゲーションリストを縦並びに
            const navList = nav.querySelector('.nav-list');
            navList.style.flexDirection = 'column';
            navList.style.gap = '15px';
            navList.style.alignItems = 'center';
            
            // ハンバーガーアイコンをXに変更
            hamburger.classList.add('active');
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            
            hamburger.setAttribute('aria-label', 'メニューを閉じる');
        } else {
            // メニューを閉じる
            nav.style.display = 'none';
            hamburger.classList.remove('active');
            
            // ハンバーガーアイコンを元に戻す
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
            
            hamburger.setAttribute('aria-label', 'メニューを開く');
        }
    }
    
    // ハンバーガーメニューのクリックイベント
    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
    }
    
    // ナビゲーションリンクのクリック時にメニューを閉じる
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen && window.innerWidth <= 768) {
                toggleMenu();
            }
        });
    });
    
    // ウィンドウサイズ変更時の処理
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            // デスクトップサイズになったらメニューをリセット
            if (isMenuOpen) {
                isMenuOpen = false;
                nav.style.display = '';
                nav.style.position = '';
                nav.style.top = '';
                nav.style.left = '';
                nav.style.right = '';
                nav.style.backgroundColor = '';
                nav.style.backdropFilter = '';
                nav.style.boxShadow = '';
                nav.style.padding = '';
                nav.style.zIndex = '';
                
                const navList = nav.querySelector('.nav-list');
                navList.style.flexDirection = '';
                navList.style.gap = '';
                navList.style.alignItems = '';
                
                hamburger.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                });
                
                hamburger.setAttribute('aria-label', 'メニューを開く');
            }
        } else {
            // モバイルサイズでメニューが開いていない場合は非表示
            if (!isMenuOpen) {
                nav.style.display = 'none';
            }
        }
    });
    
    // 初期設定：モバイルサイズの場合はメニューを非表示
    if (window.innerWidth <= 768) {
        nav.style.display = 'none';
    }
    
    // スクロール時のヘッダー処理
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // ヘッダーの背景透明度調整
        if (scrollTop > 50) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
    
    // スムーズスクロール機能
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // スクロールアニメーション
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // アニメーション対象要素の初期設定と監視開始
    const animateElements = document.querySelectorAll('.philosophy-content, .business-card, .news-item, .contact-content');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });
    
    // カードホバー効果の強化
    const businessCards = document.querySelectorAll('.business-card');
    businessCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // ニュースアイテムのクリック効果
    const newsItems = document.querySelectorAll('.news-item');
    newsItems.forEach(item => {
        item.addEventListener('click', function() {
            // 実際のリンク先があれば遷移する処理をここに追加
            console.log('ニュース記事がクリックされました:', this.querySelector('.news-title').textContent);
        });
        
        // ホバー効果
        item.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f8fafc';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#ffffff';
        });
    });
    
    // フォームの簡単なバリデーション（将来のコンタクトフォーム用）
    function setupFormValidation() {
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const requiredFields = form.querySelectorAll('[required]');
                let isValid = true;
                
                requiredFields.forEach(field => {
                    if (!field.value.trim()) {
                        isValid = false;
                        field.style.borderColor = '#ef4444';
                    } else {
                        field.style.borderColor = '#d1d5db';
                    }
                });
                
                if (isValid) {
                    // フォーム送信処理
                    console.log('フォームが送信されました');
                } else {
                    console.log('必須項目を入力してください');
                }
            });
        });
    }
    
    setupFormValidation();
    
    // パフォーマンス最適化：画像の遅延読み込み
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // ページ読み込み完了時の処理
    window.addEventListener('load', () => {
        // ローディングアニメーションがある場合はここで非表示にする
        const loader = document.querySelector('.loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 300);
        }
        
        // 初期アニメーションの実行
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            heroTitle.style.opacity = '0';
            heroTitle.style.transform = 'translateY(30px)';
            heroTitle.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
            
            setTimeout(() => {
                heroTitle.style.opacity = '1';
                heroTitle.style.transform = 'translateY(0)';
            }, 300);
        }
    });
});