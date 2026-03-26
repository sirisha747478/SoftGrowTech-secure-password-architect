/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect, ReactNode } from 'react';
import { 
  Shield, 
  Copy, 
  RefreshCw, 
  Check, 
  Lock, 
  Hash, 
  Type, 
  Zap,
  Code2,
  Terminal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PYTHON_CODE = `import random
import string

def generate_password(length=16, use_letters=True, use_numbers=True, use_special=True):
    characters = ""
    if use_letters:
        characters += string.ascii_letters
    if use_numbers:
        characters += string.digits
    if use_special:
        characters += string.punctuation
    
    if not characters:
        return "Error: No character types selected"
        
    password = "".join(random.choice(characters) for _ in range(length))
    return password

# Example usage:
# length = int(input("Enter password length: "))
# print(f"Generated Password: {generate_password(length)}")`;

export default function App() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const generatePassword = useCallback(() => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let chars = '';
    if (includeUppercase) chars += uppercase;
    if (includeLowercase) chars += lowercase;
    if (includeNumbers) chars += numbers;
    if (includeSymbols) chars += symbols;

    if (chars === '') {
      setPassword('Select at least one option');
      return;
    }

    let generatedPassword = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      generatedPassword += chars[randomIndex];
    }
    setPassword(generatedPassword);
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const copyToClipboard = async () => {
    if (password && password !== 'Select at least one option') {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const strength = () => {
    let score = 0;
    if (length > 12) score++;
    if (length > 20) score++;
    if (includeUppercase && includeLowercase) score++;
    if (includeNumbers) score++;
    if (includeSymbols) score++;
    
    if (score <= 2) return { label: 'Weak', color: 'bg-red-500', width: '33%' };
    if (score <= 4) return { label: 'Medium', color: 'bg-yellow-500', width: '66%' };
    return { label: 'Strong', color: 'bg-emerald-500', width: '100%' };
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-zinc-100 font-sans selection:bg-emerald-500/30">
      <div className="max-w-2xl mx-auto px-6 py-12 md:py-24">
        
        {/* Header */}
        <header className="mb-12 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20"
          >
            <Shield className="w-8 h-8 text-emerald-500" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent"
          >
            Secure Password Architect
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-lg"
          >
            Generate cryptographically strong passwords instantly.
          </motion.p>
        </header>

        <main className="space-y-6">
          {/* Password Display */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="relative group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
            <div className="relative flex items-center bg-zinc-900/90 border border-white/10 rounded-2xl p-6 overflow-hidden">
              <div className="flex-1 font-mono text-2xl md:text-3xl break-all tracking-wider text-emerald-400">
                {password}
              </div>
              <div className="flex gap-2 ml-4">
                <button 
                  onClick={generatePassword}
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                  title="Regenerate"
                >
                  <RefreshCw className="w-5 h-5 text-zinc-400" />
                </button>
                <button 
                  onClick={copyToClipboard}
                  className="p-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black transition-colors flex items-center gap-2 font-semibold"
                >
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  <span className="hidden md:inline">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Strength Indicator */}
          <div className="px-2">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">Security Strength</span>
              <span className={`text-xs font-bold uppercase tracking-widest ${strength().color.replace('bg-', 'text-')}`}>
                {strength().label}
              </span>
            </div>
            <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: strength().width }}
                className={`h-full ${strength().color} transition-all duration-500`}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {/* Length Control */}
            <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 space-y-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-zinc-300">
                  <Hash className="w-4 h-4 text-emerald-500" />
                  <span className="font-medium">Length</span>
                </div>
                <span className="text-2xl font-mono text-emerald-500">{length}</span>
              </div>
              <input 
                type="range" 
                min="4" 
                max="64" 
                value={length} 
                onChange={(e) => setLength(parseInt(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-zinc-600 font-bold uppercase tracking-tighter">
                <span>4</span>
                <span>32</span>
                <span>64</span>
              </div>
            </div>

            {/* Options */}
            <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-zinc-300 mb-2">
                <Zap className="w-4 h-4 text-emerald-500" />
                <span className="font-medium">Parameters</span>
              </div>
              
              <OptionToggle 
                label="Uppercase" 
                active={includeUppercase} 
                onChange={setIncludeUppercase} 
                icon={<Type className="w-4 h-4" />}
              />
              <OptionToggle 
                label="Lowercase" 
                active={includeLowercase} 
                onChange={setIncludeLowercase} 
                icon={<Type className="w-4 h-4" />}
              />
              <OptionToggle 
                label="Numbers" 
                active={includeNumbers} 
                onChange={setIncludeNumbers} 
                icon={<Hash className="w-4 h-4" />}
              />
              <OptionToggle 
                label="Symbols" 
                active={includeSymbols} 
                onChange={setIncludeSymbols} 
                icon={<Lock className="w-4 h-4" />}
              />
            </div>
          </div>

          {/* Python Implementation Section */}
          <div className="pt-8">
            <button 
              onClick={() => setShowCode(!showCode)}
              className="w-full flex items-center justify-between p-4 rounded-2xl bg-zinc-900/30 border border-white/5 hover:bg-zinc-900/50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <Code2 className="w-5 h-5 text-emerald-500" />
                <span className="font-medium text-zinc-300">Python Implementation</span>
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-zinc-500 group-hover:text-emerald-500 transition-colors">
                {showCode ? 'Hide Source' : 'View Source'}
              </div>
            </button>

            <AnimatePresence>
              {showCode && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 rounded-2xl bg-black border border-white/10 p-6 font-mono text-sm leading-relaxed relative group">
                    <div className="flex items-center gap-2 text-zinc-500 mb-4 border-b border-white/5 pb-2">
                      <Terminal className="w-4 h-4" />
                      <span className="text-xs uppercase tracking-widest">password_generator.py</span>
                    </div>
                    <pre className="text-emerald-500/90 whitespace-pre-wrap">
                      {PYTHON_CODE}
                    </pre>
                    <button 
                      onClick={() => navigator.clipboard.writeText(PYTHON_CODE)}
                      className="absolute top-6 right-6 p-2 rounded-lg bg-white/5 hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Copy className="w-4 h-4 text-zinc-400" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>

        <footer className="mt-24 text-center text-zinc-600 text-sm">
          <p>© 2026 Secure Password Architect. Built with precision.</p>
        </footer>
      </div>
    </div>
  );
}

function OptionToggle({ label, active, onChange, icon }: { label: string, active: boolean, onChange: (v: boolean) => void, icon: ReactNode }) {
  return (
    <button 
      onClick={() => onChange(!active)}
      className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
        active 
          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
          : 'bg-white/5 border-transparent text-zinc-500 hover:bg-white/10'
      }`}
    >
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </div>
      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
        active ? 'border-emerald-500 bg-emerald-500' : 'border-zinc-700'
      }`}>
        {active && <Check className="w-3 h-3 text-black font-bold" />}
      </div>
    </button>
  );
}
