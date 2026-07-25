import Header from "components/Header";
import Footer from "components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-start justify-center px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">Ο συνεργάτης δεν βρέθηκε</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-navy-700">
          Ο σύνδεσμος που ανοίξατε δεν αντιστοιχεί σε διαθέσιμο συνεργάτη. Μπορείτε να επιστρέψετε στην αρχική και να δείτε
          τους συνεργάτες μας.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800"
          >
            Επιστροφή στην αρχική
          </a>
          <a
            href="/#partners"
            className="inline-flex items-center justify-center rounded-lg border border-navy-200 bg-white px-5 py-3 text-sm font-semibold text-navy-900 shadow-sm transition hover:bg-navy-50"
          >
            Δείτε συνεργάτες
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
