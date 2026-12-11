const lots = [
    {
        id: "lot-001",
        title: "Поставка офисной мебели",
        description: "Закупка столов, стульев и шкафов для нового офиса.",
        status: "active",
        startDate: "2026-10-01T10:00:00Z",
        endDate: "2026-11-01T18:00:00Z",
        budjet: 1500000,
        category: "Мебель",
        organizer: {id: "org-01", name: "ООО Вектор", contact: "info@vektor.ru"},
        documents: ["doc-001", "doc-002"]
    },
    {
        id: "lot-002",
        title: "Разработка мобильного приложения",
        description: "Создание iOS и Android приложения для доставки еды.",
        status: "active",
        startDate: "2026-10-05T09:00:00Z",
        endDate: "2026-12-15T23:59:59Z",
        budjet: 3500000,
        category: "IT-услуги",
        organizer: {id: "org-02", name: "АО ТехСтарт", contact: "hr@techstart.ru"},
        documents: ["doc-003"]
    },
    {
        ...Array.from({length: 13}, (_, i) => ({

            id: `lot-00${i+3}`,
            title: `Закупка оборудования ${i + 3}`,
            description: "Описание закупки оборудования.",
            status: i % 2 === 0 ? "active" : "closed",
            startDate: `2026-09-${String(i + 10).padStart(2, '0')}T10:00:00Z`,
            endDate: `2026-11-${String(i + 10).padStart(2, '0')}T10:00:00Z`,
            budjet: 500000 + (i * 100000),
            category: "Оборудование",
            organizer: { id: `org-0${i}`, name: `Организатор${i}`, contact: `mail${i}@test.ru`},
            documents: []
        }))
    }
]

const bids = [
    {
        id: "bid-001",
        lotId: "lot-001",
        supplierName: "ООО Мебель-Плюс",
        description: "Предлагаем полный комплект мебели из массива дуба.",
        status: "pending",
        submissionDate: "2026-10-15T14:30:00Z",
        amount: 1450000,
        contactPerson: "Иванов Иван",
        contacts: { phone: "+79991112233", email: "sales@mebelplus.ru" },
        attachments: ["Спецификация.pdf"]
    },
    ...Array.from({length: 14}, (_, i) => ({
        id:`bid-00${i + 2}`,
        lotId: `lot-00${(i % 5) + 1}`,
        supplierName: `Поставщик  ${i}`,
        description: "Стандартное коммерческое предложение.",
        status: i % 3 === 0 ? "accepted" : "pending",
        submissionDate: `2026-10-${String(i + 10).padStart(2, '0')}T12:00:00Z`,
        amount: 1000000 + (i * 50000),
        contactPerson: "Менеджер",
        contacts: { phone: "+79990000000", email: "mail@test.ru" },
        attachments: []
    }))
]

const documents = [
    {
        id: "doc-001",
        title: "Техническое задание на мебель",
        type: "pdf",
        status: "approved",
        uploadDate: "2026-10-01T11:00:00Z",
        fileSize: "2,5 MB",
        uploadedBy: "Организатор",
        description: "Подробные размеры и материалы.",
        lotId: "lot-001"
    },
    ...Array.from({length: 14}, (_, i) => ({
        id: `doc-00${i + 2}`,
        title: `Документ ${i + 2}`,
        type: i % 2 === 0 ? "docx" : "pdf",
        status: "approved",
        uploadDate: `2026-10-0${(i % 8) + 1}T10:00:00Z`,
        fileSize: "1,2 MB",
        uploadedBy: "Система",
        description: "Описание файла",
        lotId: `lot-00${(i % 5) + 1}`
    }))
]