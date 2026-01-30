import { useState, useRef } from 'react';
import { UserCharacter } from '@/types/adventure';
import { Upload, User, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface CharacterCreationProps {
  onComplete: (character: UserCharacter) => void;
}

const interestOptions = [
  '探险', '科学', '艺术', '音乐', '运动', '阅读',
  '游戏', '动物', '自然', '科技', '历史', '数学',
];

export const CharacterCreation = ({ onComplete }: CharacterCreationProps) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
  const [interests, setInterests] = useState<string[]>([]);
  const [avatar, setAvatar] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = () => {
    if (name && age && interests.length > 0) {
      const character: UserCharacter = {
        id: `user-${Date.now()}`,
        name,
        age: parseInt(age),
        gender,
        interests,
        avatar,
        createdAt: new Date().toISOString(),
      };
      onComplete(character);
    }
  };

  const isValid = name && age && interests.length > 0;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-12 bg-gradient-to-br from-background to-card overflow-y-auto">
      <div className="w-full max-w-3xl animate-fade-in">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-foreground mb-4 flex items-center justify-center gap-4">
            <Sparkles className="w-12 h-12 text-primary animate-glow-pulse" />
            创建你的角色
            <Sparkles className="w-12 h-12 text-primary animate-glow-pulse" />
          </h1>
          <p className="text-xl text-muted-foreground">让我们了解一下你</p>
        </div>

        <div className="bg-card rounded-3xl p-10 border-2 border-border space-y-8">
          {/* Avatar Upload */}
          <div className="flex flex-col items-center">
            <Label className="text-lg text-foreground mb-4">上传照片（可选）</Label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-32 h-32 rounded-full border-4 border-dashed border-primary hover:border-secondary transition-all flex items-center justify-center bg-card hover:bg-card/50 overflow-hidden group"
            >
              {avatar ? (
                <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center text-muted-foreground group-hover:text-primary transition-colors">
                  <Upload className="w-8 h-8 mb-2" />
                  <span className="text-xs">点击上传</span>
                </div>
              )}
            </button>
          </div>

          {/* Name */}
          <div>
            <Label htmlFor="name" className="text-lg text-foreground mb-2 block">
              你的名字
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="输入你的名字"
              className="text-lg h-14 bg-background border-2"
            />
          </div>

          {/* Age */}
          <div>
            <Label htmlFor="age" className="text-lg text-foreground mb-2 block">
              你的年龄
            </Label>
            <Input
              id="age"
              type="number"
              min="3"
              max="18"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="输入你的年龄"
              className="text-lg h-14 bg-background border-2"
            />
          </div>

          {/* Gender */}
          <div>
            <Label className="text-lg text-foreground mb-4 block">性别</Label>
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: 'male' as const, label: '男生', icon: '👦' },
                { value: 'female' as const, label: '女生', icon: '👧' },
                { value: 'other' as const, label: '其他', icon: '🌟' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setGender(option.value)}
                  className={cn(
                    'p-6 rounded-2xl border-2 transition-all hover:scale-105',
                    gender === option.value
                      ? 'border-primary bg-primary/10 shadow-[0_0_30px_rgba(103,156,255,0.3)]'
                      : 'border-border bg-background hover:border-primary/50'
                  )}
                >
                  <div className="text-5xl mb-2">{option.icon}</div>
                  <div className="text-lg font-medium text-foreground">{option.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div>
            <Label className="text-lg text-foreground mb-4 block">
              兴趣爱好（选择至少1个）
            </Label>
            <div className="grid grid-cols-4 gap-3">
              {interestOptions.map((interest) => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={cn(
                    'px-4 py-3 rounded-xl border-2 transition-all text-sm font-medium',
                    interests.includes(interest)
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border bg-background text-foreground hover:border-primary/50'
                  )}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-6">
            <button
              onClick={handleSubmit}
              disabled={!isValid}
              className={cn(
                'px-16 py-6 bg-gradient-to-r from-primary to-secondary text-foreground text-2xl font-bold rounded-full transition-all',
                isValid
                  ? 'hover:scale-105 hover:shadow-[0_0_40px_rgba(103,156,255,0.5)] cursor-pointer'
                  : 'opacity-50 cursor-not-allowed'
              )}
            >
              <div className="flex items-center gap-3">
                <User className="w-6 h-6" />
                创建角色
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
