'use client';

import { useState } from 'react';
import { ArrowRight, Check, Smartphone, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function TradeInPage() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        deviceModel: '',
        condition: '',
        userEmail: '',
        userPhone: '',
    });
    const [quote, setQuote] = useState<number | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleDeviceSelect = (model: string) => {
        setFormData({ ...formData, deviceModel: model });
        setStep(2);
    };

    const handleConditionSelect = (condition: string) => {
        setFormData({ ...formData, condition });
        // Mock quote logic
        const basePrice = formData.deviceModel.includes('Pro') ? 800 : 500;
        const conditionMultiplier = condition === 'Good' ? 1 : condition === 'Fair' ? 0.7 : 0.4;
        setQuote(Math.round(basePrice * conditionMultiplier));
        setStep(3);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const res = await fetch('/api/trade-in', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, quotedValue: quote }),
            });

            if (res.ok) {
                setIsSuccess(true);
                setStep(4);
            } else {
                alert('Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error(error);
            alert('Error submitting form.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500 selection:text-white">
            <header className="container mx-auto px-4 py-6">
                <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    TechTrade
                </Link>
            </header>

            <main className="container mx-auto px-4 py-12 max-w-2xl">
                <div className="mb-8">
                    <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                        <span className={step >= 1 ? 'text-blue-400 font-bold' : ''}>1. Device</span>
                        <span className={step >= 2 ? 'text-blue-400 font-bold' : ''}>2. Condition</span>
                        <span className={step >= 3 ? 'text-blue-400 font-bold' : ''}>3. Quote & Info</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-blue-500 transition-all duration-500 ease-out"
                            style={{ width: `${(step / 3) * 100}%` }}
                        />
                    </div>
                </div>

                {step === 1 && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h1 className="text-3xl font-bold mb-6">Select your device</h1>
                        <div className="grid gap-4">
                            {['iPhone 15 Pro Max', 'iPhone 15', 'iPhone 14 Pro', 'Samsung Galaxy S24', 'Google Pixel 8'].map((model) => (
                                <button
                                    key={model}
                                    onClick={() => handleDeviceSelect(model)}
                                    className="bg-slate-800 hover:bg-slate-700 p-4 rounded-xl text-left flex items-center justify-between group transition-all border border-transparent hover:border-blue-500/50"
                                >
                                    <span className="font-medium text-lg">{model}</span>
                                    <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h1 className="text-3xl font-bold mb-6">What condition is it in?</h1>
                        <div className="grid gap-4">
                            {[
                                { label: 'Good', desc: 'No cracks, fully functional, normal wear.' },
                                { label: 'Fair', desc: 'Minor scratches, fully functional.' },
                                { label: 'Broken', desc: 'Cracked screen or body, but turns on.' }
                            ].map((item) => (
                                <button
                                    key={item.label}
                                    onClick={() => handleConditionSelect(item.label)}
                                    className="bg-slate-800 hover:bg-slate-700 p-6 rounded-xl text-left transition-all border border-transparent hover:border-blue-500/50"
                                >
                                    <div className="font-bold text-lg mb-1">{item.label}</div>
                                    <div className="text-slate-400 text-sm">{item.desc}</div>
                                </button>
                            ))}
                        </div>
                        <button onClick={() => setStep(1)} className="mt-6 text-slate-500 hover:text-white text-sm underline">
                            Back to devices
                        </button>
                    </div>
                )}

                {step === 3 && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-8 rounded-2xl mb-8 text-center">
                            <div className="text-blue-100 mb-2">Your Estimated Offer</div>
                            <div className="text-5xl font-bold mb-2">${quote}</div>
                            <div className="text-sm text-blue-100 opacity-80">Valid for 7 days</div>
                        </div>

                        <h2 className="text-xl font-bold mb-4">Lock in this price</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Email Address</label>
                                <input
                                    required
                                    type="email"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                                    placeholder="you@example.com"
                                    value={formData.userEmail}
                                    onChange={(e) => setFormData({ ...formData, userEmail: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Phone Number</label>
                                <input
                                    required
                                    type="tel"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                                    placeholder="(555) 123-4567"
                                    value={formData.userPhone}
                                    onChange={(e) => setFormData({ ...formData, userPhone: e.target.value })}
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-white text-slate-950 font-bold text-lg py-4 rounded-xl hover:bg-blue-50 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    'Get Paid Now'
                                )}
                            </button>
                        </form>
                        <button onClick={() => setStep(2)} className="mt-6 text-slate-500 hover:text-white text-sm underline block mx-auto">
                            Back to condition
                        </button>
                    </div>
                )}

                {step === 4 && isSuccess && (
                    <div className="text-center animate-in fade-in zoom-in duration-500 py-12">
                        <div className="bg-green-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-400">
                            <Check className="w-10 h-10" />
                        </div>
                        <h2 className="text-3xl font-bold mb-4">Success!</h2>
                        <p className="text-slate-400 text-lg mb-8">
                            We've sent a confirmation to <b>{formData.userEmail}</b> with your shipping label and instructions.
                        </p>
                        <Link href="/" className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-full font-medium transition-colors">
                            Return Home
                        </Link>
                    </div>
                )}
            </main>
        </div>
    );
}
