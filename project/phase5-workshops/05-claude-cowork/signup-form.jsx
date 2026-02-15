import { useState } from 'react';

export default function Workshop05SignupForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    experienceLevel: '',
    adminTasksWaste: '',
    dietaryRestrictions: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    console.log('Form submitted:', formData);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      role: '',
      experienceLevel: '',
      adminTasksWaste: '',
      dietaryRestrictions: ''
    });
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <>
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />

        <div className="min-h-screen bg-[#0A0A0A] text-[#F5F0EB] font-sans flex items-center justify-center p-8">
          <style>{`
            body { margin: 0; padding: 0; }
            .font-serif { font-family: 'Instrument Serif', serif; }
            .font-sans { font-family: 'DM Sans', sans-serif; }
            .font-mono { font-family: 'Space Mono', monospace; }
          `}</style>

          <div className="max-w-2xl w-full text-center">
            <div className="mb-8 text-6xl">✓</div>
            <h1 className="text-5xl font-serif mb-6 text-[#E8913A]">
              You're Registered!
            </h1>
            <p className="text-xl text-[#F5F0EB]/80 mb-8">
              Check your email for confirmation and pre-event details.
            </p>

            <div className="bg-[#F5F0EB]/5 border border-[#E8913A]/20 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-serif mb-4">What's Next?</h2>
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3">
                  <div className="text-[#E8913A] text-xl">1.</div>
                  <div>
                    <strong>Check your email</strong> - You'll receive confirmation with logistics and setup instructions
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-[#E8913A] text-xl">2.</div>
                  <div>
                    <strong>Set up Claude account</strong> - Create a free account at claude.ai (Pro recommended for workshop)
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-[#E8913A] text-xl">3.</div>
                  <div>
                    <strong>Join our Discord</strong> - Get help, share progress, connect with community at discord.gg/5Vev8Ur3HX
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-[#E8913A] text-xl">4.</div>
                  <div>
                    <strong>Bring your laptop</strong> - And come ready to automate!
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#E8913A]/10 border border-[#E8913A]/30 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-semibold mb-3">Workshop Details</h3>
              <div className="space-y-2 text-[#F5F0EB]/80">
                <p><strong className="text-[#E8913A]">Workshop:</strong> Claude Cowork: Automate Non-Coding Work</p>
                <p><strong className="text-[#E8913A]">Location:</strong> The Turkish Brew, 1444 N 7th St, Philadelphia, PA 19122</p>
                <p><strong className="text-[#E8913A]">Duration:</strong> 2-3 hours (30 min intro, 60 min hands-on, 30 min Q&A)</p>
                <p><strong className="text-[#E8913A]">Parking:</strong> Street parking available, Temple University lots nearby</p>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={handleReset}
                className="px-6 py-3 bg-[#F5F0EB]/10 border border-[#E8913A]/30 rounded-lg text-[#F5F0EB] hover:bg-[#F5F0EB]/20 transition font-mono text-sm"
              >
                REGISTER ANOTHER
              </button>
              <a
                href="https://discord.gg/5Vev8Ur3HX"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#E8913A] text-[#0A0A0A] rounded-lg hover:bg-[#E8913A]/90 transition font-mono text-sm font-bold"
              >
                JOIN DISCORD →
              </a>
            </div>

            <p className="mt-8 text-sm text-[#F5F0EB]/60">
              Questions? Email us or ask in Discord
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />

      <div className="min-h-screen bg-[#0A0A0A] text-[#F5F0EB] font-sans">
        <style>{`
          body { margin: 0; padding: 0; }
          .font-serif { font-family: 'Instrument Serif', serif; }
          .font-sans { font-family: 'DM Sans', sans-serif; }
          .font-mono { font-family: 'Space Mono', monospace; }
        `}</style>

        <div className="max-w-3xl mx-auto p-8 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="font-mono text-sm text-[#E8913A] mb-4 tracking-wider">
              CODE & COFFEE PHILADELPHIA • WORKSHOP 05
            </div>
            <h1 className="text-5xl font-serif mb-4 text-[#E8913A]">
              Claude Cowork Workshop
            </h1>
            <p className="text-xl text-[#F5F0EB]/70">
              Automate Non-Coding Work
            </p>
          </div>

          {/* Workshop Info */}
          <div className="bg-[#F5F0EB]/5 border border-[#E8913A]/20 rounded-lg p-6 mb-8">
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-[#E8913A] font-mono">LOCATION:</span>
                <br />The Turkish Brew
                <br />1444 N 7th Street
                <br />Philadelphia, PA 19122
              </div>
              <div>
                <span className="text-[#E8913A] font-mono">DURATION:</span>
                <br />2-3 hours
                <br />30 min intro + 60 min hands-on + 30 min Q&A
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-mono text-[#E8913A] mb-2">
                FULL NAME *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F5F0EB]/5 border border-[#E8913A]/30 rounded-lg text-[#F5F0EB] placeholder-[#F5F0EB]/40 focus:outline-none focus:border-[#E8913A] focus:ring-1 focus:ring-[#E8913A] transition"
                placeholder="Jane Smith"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-mono text-[#E8913A] mb-2">
                EMAIL ADDRESS *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F5F0EB]/5 border border-[#E8913A]/30 rounded-lg text-[#F5F0EB] placeholder-[#F5F0EB]/40 focus:outline-none focus:border-[#E8913A] focus:ring-1 focus:ring-[#E8913A] transition"
                placeholder="jane@example.com"
              />
            </div>

            {/* Role */}
            <div>
              <label htmlFor="role" className="block text-sm font-mono text-[#E8913A] mb-2">
                CURRENT ROLE *
              </label>
              <select
                id="role"
                name="role"
                required
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F5F0EB]/5 border border-[#E8913A]/30 rounded-lg text-[#F5F0EB] focus:outline-none focus:border-[#E8913A] focus:ring-1 focus:ring-[#E8913A] transition"
              >
                <option value="">Select your role...</option>
                <option value="developer">Software Developer</option>
                <option value="designer">Designer</option>
                <option value="product-manager">Product Manager</option>
                <option value="founder">Startup Founder</option>
                <option value="data-analyst">Data Analyst</option>
                <option value="freelancer">Freelancer</option>
                <option value="student">Student</option>
                <option value="career-changer">Career Changer</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Experience Level */}
            <div>
              <label htmlFor="experienceLevel" className="block text-sm font-mono text-[#E8913A] mb-2">
                AI TOOLS EXPERIENCE *
              </label>
              <select
                id="experienceLevel"
                name="experienceLevel"
                required
                value={formData.experienceLevel}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F5F0EB]/5 border border-[#E8913A]/30 rounded-lg text-[#F5F0EB] focus:outline-none focus:border-[#E8913A] focus:ring-1 focus:ring-[#E8913A] transition"
              >
                <option value="">Select experience level...</option>
                <option value="never-used">Never used AI tools</option>
                <option value="beginner">Beginner (ChatGPT for basic questions)</option>
                <option value="intermediate">Intermediate (Regular AI user)</option>
                <option value="advanced">Advanced (Use AI for automation)</option>
              </select>
            </div>

            {/* Admin Tasks */}
            <div>
              <label htmlFor="adminTasksWaste" className="block text-sm font-mono text-[#E8913A] mb-2">
                WHAT ADMIN TASKS WASTE YOUR TIME? *
              </label>
              <textarea
                id="adminTasksWaste"
                name="adminTasksWaste"
                required
                value={formData.adminTasksWaste}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-[#F5F0EB]/5 border border-[#E8913A]/30 rounded-lg text-[#F5F0EB] placeholder-[#F5F0EB]/40 focus:outline-none focus:border-[#E8913A] focus:ring-1 focus:ring-[#E8913A] transition resize-none"
                placeholder="e.g., Weekly reports, organizing files, creating presentations, data entry, invoice generation..."
              />
              <p className="mt-2 text-xs text-[#F5F0EB]/60">
                This helps us tailor examples to what you actually need
              </p>
            </div>

            {/* Dietary Restrictions */}
            <div>
              <label htmlFor="dietaryRestrictions" className="block text-sm font-mono text-[#E8913A] mb-2">
                DIETARY RESTRICTIONS
              </label>
              <input
                type="text"
                id="dietaryRestrictions"
                name="dietaryRestrictions"
                value={formData.dietaryRestrictions}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F5F0EB]/5 border border-[#E8913A]/30 rounded-lg text-[#F5F0EB] placeholder-[#F5F0EB]/40 focus:outline-none focus:border-[#E8913A] focus:ring-1 focus:ring-[#E8913A] transition"
                placeholder="Vegetarian, vegan, gluten-free, etc."
              />
              <p className="mt-2 text-xs text-[#F5F0EB]/60">
                Light refreshments will be provided
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-[#E8913A] text-[#0A0A0A] rounded-lg font-mono font-bold text-sm hover:bg-[#E8913A]/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'REGISTERING...' : 'REGISTER FOR WORKSHOP →'}
            </button>
          </form>

          {/* Footer Info */}
          <div className="mt-8 text-center text-sm text-[#F5F0EB]/60">
            <p>Free event • Open to all skill levels • Bring your laptop</p>
            <p className="mt-2">
              Hosted by Code & Coffee Philadelphia
              <br />
              Fiscally sponsored by Hack Club (EIN 81-2908499)
            </p>
          </div>

          {/* Community Links */}
          <div className="mt-8 pt-8 border-t border-[#E8913A]/20 text-center">
            <p className="text-sm text-[#F5F0EB]/70 mb-4">
              Join our community before the workshop
            </p>
            <div className="flex gap-4 justify-center text-sm">
              <a
                href="https://discord.gg/5Vev8Ur3HX"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E8913A] hover:underline"
              >
                Discord
              </a>
              <span className="text-[#F5F0EB]/40">•</span>
              <a
                href="https://www.instagram.com/philly_codes/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E8913A] hover:underline"
              >
                Instagram @philly_codes
              </a>
              <span className="text-[#F5F0EB]/40">•</span>
              <a
                href="https://www.meetup.com/code-coffee-philly/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E8913A] hover:underline"
              >
                Meetup
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
