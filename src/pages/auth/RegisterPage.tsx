import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Lock,
  User,
  GraduationCap,
  ArrowRight,
  Building2 } from
'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { Select } from '../../components/ui/Select';
interface RegisterPageProps {
  onRegister: (role: 'student' | 'faculty' | 'admin') => void;
  onLoginClick: () => void;
}
export function RegisterPage({ onRegister, onLoginClick }: RegisterPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    department: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onRegister(formData.role as 'student' | 'faculty' | 'admin');
    }, 1500);
  };
  return (
    <div className="min-h-screen w-full flex bg-white">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 to-secondary-700 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black/20"></div>

        <div className="relative z-10 text-white max-w-lg">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.2
            }}>

            <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl inline-block mb-6 shadow-xl border border-white/20">
              <GraduationCap className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Join your campus community.
            </h1>
            <p className="text-lg text-primary-100 leading-relaxed">
              Create an account to access your classes, connect with peers, and
              stay updated with campus events.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-50">
        <motion.div
          initial={{
            opacity: 0,
            x: 20
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          className="w-full max-w-md">

          <div className="text-center mb-8 lg:text-left">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Create Account
            </h2>
            <p className="text-slate-500">Enter your details to get started.</p>
          </div>

          <Card className="p-8 shadow-xl shadow-slate-200/50 border-none">
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Full Name"
                placeholder="John Doe"
                icon={<User className="h-4 w-4" />}
                value={formData.name}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value
                })
                }
                required />


              <Input
                label="Email Address"
                type="email"
                placeholder="you@university.edu"
                icon={<Mail className="h-4 w-4" />}
                value={formData.email}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value
                })
                }
                required />


              <div className="grid grid-cols-2 gap-4">
                <Select
                  label="I am a..."
                  value={formData.role}
                  onChange={(val) =>
                  setFormData({
                    ...formData,
                    role: val
                  })
                  }
                  options={[
                  {
                    value: 'student',
                    label: 'Student',
                    icon: <User className="h-4 w-4" />
                  },
                  {
                    value: 'faculty',
                    label: 'Faculty',
                    icon: <GraduationCap className="h-4 w-4" />
                  },
                  {
                    value: 'admin',
                    label: 'Admin',
                    icon: <Building2 className="h-4 w-4" />
                  }]
                  } />

                <Select
                  label="Department"
                  value={formData.department}
                  onChange={(val) =>
                  setFormData({
                    ...formData,
                    department: val
                  })
                  }
                  placeholder="Select Dept"
                  options={[
                  {
                    value: 'cs',
                    label: 'Computer Science'
                  },
                  {
                    value: 'eng',
                    label: 'Engineering'
                  },
                  {
                    value: 'arts',
                    label: 'Arts & Design'
                  },
                  {
                    value: 'bus',
                    label: 'Business'
                  }]
                  } />

              </div>

              <Input
                label="Password"
                type="password"
                placeholder="Create a password"
                icon={<Lock className="h-4 w-4" />}
                value={formData.password}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value
                })
                }
                required />


              <Button
                type="submit"
                className="w-full"
                size="lg"
                isLoading={isLoading}
                rightIcon={<ArrowRight className="h-4 w-4" />}>

                Create Account
              </Button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-100"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-slate-400">
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button type="button" variant="secondary" className="w-full">
                  Google
                </Button>
                <Button type="button" variant="secondary" className="w-full">
                  Microsoft
                </Button>
              </div>
            </form>
          </Card>

          <p className="text-center mt-8 text-sm text-slate-500">
            Already have an account?{' '}
            <button
              onClick={onLoginClick}
              className="font-semibold text-primary-600 hover:text-primary-700">

              Sign in
            </button>
          </p>
        </motion.div>
      </div>
    </div>);

}