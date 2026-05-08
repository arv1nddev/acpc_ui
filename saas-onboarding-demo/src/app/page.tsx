import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';
import MainArea from '@/components/dashboard/MainArea';

export default function Home() {
  return (
    <div className="flex h-full w-full overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <MainArea />
      </div>
    </div>
  );
}
