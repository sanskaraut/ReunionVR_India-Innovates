import Head from 'next/head';
import { Activity, Heart, Zap, Play, Pause, AlertCircle } from 'lucide-react';
import { BiometricData, Patient, TherapySession } from '@reunion-vr/shared-types';

export default function Dashboard() {
  // Mock data using shared types
  const patient: Patient = {
    id: 'p1',
    name: 'John Doe',
    age: 45,
    condition: 'Post-Traumatic Stress Disorder'
  };

  const session: TherapySession = {
    id: 's1',
    patientId: 'p1',
    startTime: new Date().toISOString(),
    scenarioId: 'scen_forest_01',
    status: 'active',
    currentStressLevel: 38
  };
    return (
        <div className="min-h-screen bg-slate-50 flex">
            <Head>
                <title>Dashboard | ReunionVR</title>
            </Head>

            {/* Sidebar Placeholder */}
            <div className="w-64 bg-white border-r border-slate-200 p-6 hidden md:block">
                <h2 className="text-2xl font-bold text-brand-700 mb-8">ReunionVR</h2>
                <nav className="space-y-4">
                    <div className="p-3 bg-brand-50 text-brand-700 rounded-lg font-medium">Monitoring</div>
                    <div className="p-3 text-slate-600 hover:bg-slate-50 rounded-lg cursor-pointer transition">Patient List</div>
                    <div className="p-3 text-slate-600 hover:bg-slate-50 rounded-lg cursor-pointer transition">Reports</div>
                    <div className="p-3 text-slate-600 hover:bg-slate-50 rounded-lg cursor-pointer transition">Settings</div>
                </nav>
            </div>

            {/* Main Content */}
            <main className="flex-1 p-8">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Live Session: John Doe</h1>
                        <p className="text-slate-500">Active Scenario: Peaceful Forest</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="flex items-center gap-2 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition">
                            <Pause size={18} /> Pause Session
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
                            <AlertCircle size={18} /> Stop VR
                        </button>
                    </div>
                </header>

                {/* Biometrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard title="Heart Rate" value="72" unit="BPM" icon={<Heart className="text-red-500" />} color="red" />
                    <StatCard title="HRV" value="45" unit="ms" icon={<Activity className="text-blue-500" />} color="blue" />
                    <StatCard title="GSR" value="2.8" unit="μS" icon={<Zap className="text-yellow-500" />} color="yellow" />
                    <StatCard title="Stress Level" value="38" unit="%" icon={<AlertCircle className="text-orange-500" />} color="orange" />
                </div>

                {/* Live Graph Placeholder */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-96 flex flex-col">
                    <h3 className="text-lg font-semibold mb-4">Biometric Trend</h3>
                    <div className="flex-1 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-400">
                        [ Interactive Chart Placeholder ]
                    </div>
                </div>
            </main>
        </div>
    );
}

function StatCard({ title, value, unit, icon, color }: any) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-2">
                <span className="text-slate-500 text-sm font-medium">{title}</span>
                {icon}
            </div>
            <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-slate-800">{value}</span>
                <span className="text-slate-400 text-sm">{unit}</span>
            </div>
        </div>
    );
}
