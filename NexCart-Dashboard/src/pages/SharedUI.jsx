import { useState } from "react";
import {
  Button, Input, Select, Modal, Pagination, StatusBadge,
  LoadingState, EmptyState, ErrorState,
} from "../components/ui";
import { notify } from "../components/ui/toast.js";

function Section({ title, children }) {
  return <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h2 className="border-b border-slate-100 pb-3 text-lg font-bold text-slate-800">{title}</h2>{children}</section>;
}

export default function SharedUI() {
  const [modalOpen, setModalOpen] = useState(false);
  const [page, setPage] = useState(2);
  return <main dir="rtl" className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-8">
    <div className="mx-auto max-w-5xl space-y-6">
      <header><p className="text-sm font-semibold text-cyan-700">NexCart Dashboard</p><h1 className="mt-1 text-3xl font-bold">معاينة Shared UI</h1><p className="mt-2 text-slate-500">مكوّنات الواجهة المشتركة وحالاتها، مبنية باستخدام Tailwind CSS.</p></header>
      <Section title="الأزرار"><div className="flex flex-wrap gap-3"><Button>أساسي</Button><Button variant="secondary">ثانوي</Button><Button variant="danger">حذف</Button><Button variant="ghost">هادئ</Button><Button loading>جارٍ الحفظ</Button><Button onClick={() => { notify.success("تم الحفظ بنجاح"); }}>جرّبي إشعار نجاح</Button><Button variant="danger" onClick={() => notify.error("تعذر تنفيذ العملية")}>جرّبي إشعار خطأ</Button></div></Section>
      <Section title="حقول الإدخال"><div className="grid gap-4 sm:grid-cols-2"><Input label="اسم المنتج" name="product" placeholder="مثال: سماعات" hint="اكتبي اسمًا واضحًا للمنتج"/><Input label="البريد الإلكتروني" name="email" type="email" error="البريد الإلكتروني غير صالح"/><Select label="حالة الطلب" name="status" options={[{ value: "pending", label: "قيد الانتظار" }, { value: "shipped", label: "تم الشحن" }]} /></div></Section>
      <Section title="حالات الطلب"><div className="flex flex-wrap gap-3"><StatusBadge status="success">مكتمل</StatusBadge><StatusBadge status="warning">قيد المعالجة</StatusBadge><StatusBadge status="danger">ملغي</StatusBadge><StatusBadge status="info">تم الشحن</StatusBadge><StatusBadge>مسودة</StatusBadge></div></Section>
      <Section title="التنقل بين الصفحات"><Pagination page={page} totalPages={8} onPageChange={setPage}/><p className="text-center text-sm text-slate-500">الصفحة الحالية: {page}</p></Section>
      <Section title="حالات التحميل والبيانات"><div className="grid gap-4 md:grid-cols-3"><div className="rounded-xl border border-slate-100"><LoadingState/></div><div className="rounded-xl border border-slate-100"><EmptyState title="لا توجد منتجات" description="أضيفي منتجًا جديدًا ليظهر هنا."/></div><div className="rounded-xl border border-slate-100"><ErrorState title="تعذر تحميل المنتجات" description="تحققي من الاتصال ثم حاولي مرة أخرى." onRetry={() => notify.success("تمت إعادة المحاولة")}/></div></div></Section>
      <Section title="النافذة المنبثقة"><Button onClick={() => setModalOpen(true)}>افتحي النافذة</Button><Modal open={modalOpen} onClose={() => setModalOpen(false)} title="نافذة تجريبية" description="اضغطي خارج النافذة أو زر الإغلاق لإخفائها."><div className="flex justify-end"><Button variant="secondary" onClick={() => setModalOpen(false)}>إغلاق</Button></div></Modal></Section>
    </div>
  </main>;
}


