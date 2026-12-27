export const copy = {
  "en": {
    "language": "English",
    "tag": "en",
    "title": "Mirror files in rhythm — one pulse at a time",
    "intro": "Connect your storage to File Explorer on Windows. Browse files, keep selected files available offline, and review sync conflicts from one place.",
    "status": "Public Preview in preparation",
    "project": "View the product repository",
    "support": "Find help",
    "storageDescription": "Local folders, WebDAV and SMB are the built-in sources planned for the first release. MirrorPulse keeps each deployment in its own folder.",
    "adapterDescription": "Use the Adapter SDK to connect a storage service. The documentation covers the package format, configuration forms, and Worker lifecycle.",
    "adapterLink": "Read the Adapter guide",
    "navigation": "Primary navigation",
    "languages": "Choose a language"
  },
  "zh": {
    "language": "简体中文",
    "tag": "zh-CN",
    "title": "让文件按节奏同步，每一次脉动都井然有序",
    "intro": "将存储接入 Windows 文件资源管理器。在同一处浏览文件、保留所选离线文件并处理同步冲突。",
    "status": "公开预览版筹备中",
    "project": "查看产品仓库",
    "support": "获取帮助",
    "storageDescription": "首版计划内置本地文件夹、WebDAV 和 SMB。MirrorPulse 为每次部署使用独立文件夹。",
    "adapterDescription": "使用 Adapter SDK 接入存储服务。文档涵盖包格式、配置表单和 Worker 生命周期。",
    "adapterLink": "阅读适配器指南",
    "navigation": "主导航",
    "languages": "选择语言"
  },
  "ar": {
    "language": "العربية",
    "tag": "ar-SA",
    "title": "زامن ملفاتك بإيقاع منتظم، نبضة تلو الأخرى",
    "intro": "اربط مساحات التخزين بمستكشف الملفات في Windows. تصفّح ملفاتك واحتفظ بملفات محددة دون اتصال وراجع تعارضات المزامنة من مكان واحد.",
    "status": "يجري إعداد المعاينة العامة",
    "project": "عرض مستودع التطبيق",
    "support": "الحصول على المساعدة",
    "storageDescription": "من المخطط أن يتضمن الإصدار الأول المجلدات المحلية وWebDAV وSMB. يخصص MirrorPulse مجلدًا لكل عملية نشر.",
    "adapterDescription": "استخدم حزمة تطوير المهايئات للاتصال بخدمة تخزين. توضح الوثائق تنسيق الحزمة ونماذج الإعداد ودورة حياة العامل.",
    "adapterLink": "قراءة دليل المهايئات",
    "navigation": "التنقل الرئيسي",
    "languages": "اختيار اللغة"
  },
  "fr": {
    "language": "Français",
    "tag": "fr-FR",
    "title": "Synchronisez vos fichiers en rythme, une pulsation à la fois",
    "intro": "Connectez votre stockage à l’Explorateur de fichiers Windows. Parcourez vos fichiers, gardez-en certains hors ligne et examinez les conflits de synchronisation au même endroit.",
    "status": "Préversion publique en préparation",
    "project": "Consulter le dépôt du produit",
    "support": "Obtenir de l’aide",
    "storageDescription": "Les dossiers locaux, WebDAV et SMB sont les sources intégrées prévues pour la première version. MirrorPulse réserve un dossier à chaque déploiement.",
    "adapterDescription": "Utilisez le SDK d’adaptateur pour connecter un service de stockage. La documentation couvre le format des paquets, les formulaires de configuration et le cycle de vie du processus de l’adaptateur.",
    "adapterLink": "Lire le guide des adaptateurs",
    "navigation": "Navigation principale",
    "languages": "Choisir une langue"
  },
  "ru": {
    "language": "Русский",
    "tag": "ru-RU",
    "title": "Синхронизируйте файлы в едином ритме, импульс за импульсом",
    "intro": "Подключите хранилище к Проводнику Windows. Просматривайте файлы, сохраняйте выбранные файлы для работы без сети и разбирайте конфликты синхронизации в одном месте.",
    "status": "Публичная предварительная версия готовится",
    "project": "Открыть репозиторий продукта",
    "support": "Получить помощь",
    "storageDescription": "Для первой версии запланированы встроенные источники для локальных папок, WebDAV и SMB. MirrorPulse использует отдельную папку для каждого развёртывания.",
    "adapterDescription": "Используйте SDK адаптеров для подключения хранилища. В документации описаны формат пакета, формы настройки и жизненный цикл рабочего процесса.",
    "adapterLink": "Читать руководство по адаптерам",
    "navigation": "Главная навигация",
    "languages": "Выбрать язык"
  },
  "es": {
    "language": "Español",
    "tag": "es-ES",
    "title": "Sincroniza tus archivos al ritmo de cada pulso",
    "intro": "Conecta tu almacenamiento al Explorador de archivos de Windows. Examina los archivos, conserva los que elijas sin conexión y revisa los conflictos de sincronización desde un solo lugar.",
    "status": "Versión preliminar pública en preparación",
    "project": "Ver el repositorio del producto",
    "support": "Obtener ayuda",
    "storageDescription": "La primera versión prevé orígenes integrados para carpetas locales, WebDAV y SMB. MirrorPulse usa una carpeta independiente para cada implementación.",
    "adapterDescription": "Usa el SDK de adaptadores para conectar un servicio de almacenamiento. La documentación cubre el formato de los paquetes, los formularios y el ciclo de vida del proceso del adaptador.",
    "adapterLink": "Leer la guía de adaptadores",
    "navigation": "Navegación principal",
    "languages": "Elegir idioma"
  }
} as const

export type Language = keyof typeof copy
export const languages = Object.keys(copy) as Language[]

export function languageFromPath(path: string): Language {
  const first = path.split('/')[1]
  return languages.find((language) => language === first) ?? 'en'
}
