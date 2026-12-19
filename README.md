# سامانه کارشناسی متوسطه دوم سراوان — نسخه ویندوز (x64)

نصب‌کننده EXE با قابلیت نصب و حذف (Uninstall) از طریق GitHub Actions ساخته می‌شود.

## ساخت خودکار
1. همه فایل‌ها را در یک مخزن GitHub بارگذاری کنید (شاخه main).
2. تب **Actions** ← workflow به نام «Build Windows EXE» به‌صورت خودکار اجرا می‌شود.
3. پس از اتمام، فایل EXE در بخش **Artifacts** همان اجرا قرار دارد.

## انتشار در Releases (لینک مستقیم دانلود)
در GitHub: Releases ← Draft a new release ← تگ `v1.0.0` بسازید و Publish کنید.
فایل EXE خودکار به Release اضافه می‌شود. لینک:
`https://github.com/<USER>/<REPO>/releases/download/v1.0.0/Saravan-Expert-System-Setup-1.0.0-x64.exe`

## حذف برنامه
Settings ← Apps ← Installed apps ← «سامانه کارشناسی متوسطه دوم سراوان» ← Uninstall
