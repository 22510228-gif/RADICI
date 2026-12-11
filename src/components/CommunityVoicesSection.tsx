import {
  Check,
  HeartHandshake,
  ImagePlus,
  LogIn,
  LogOut,
  MessageSquare,
  PenLine,
  Share2,
  UserCheck,
  X,
} from 'lucide-react';
import { type ChangeEvent, type FormEvent, useEffect, useMemo, useState } from 'react';
import { INITIAL_COMMUNITY_STORIES } from '../data/archive';
import { getUIText } from '../data/translations';
import type {
  CommunityStory,
  Language,
  StoryCategory,
  UserAccount,
} from '../types/radici';

interface CommunityVoicesSectionProps {
  lang: Language;
}

const STORAGE_USER_KEY = 'radici_user_v1';
const STORAGE_STORIES_KEY = 'radici_stories_v1';

export function CommunityVoicesSection({ lang }: CommunityVoicesSectionProps) {
  const t = getUIText(lang);

  const [user, setUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USER_KEY);
      return saved ? (JSON.parse(saved) as UserAccount) : null;
    } catch {
      return null;
    }
  });

  const [stories, setStories] = useState<CommunityStory[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_STORIES_KEY);
      return saved ? (JSON.parse(saved) as CommunityStory[]) : INITIAL_COMMUNITY_STORIES;
    } catch {
      return INITIAL_COMMUNITY_STORIES;
    }
  });

  const [categoryFilter, setCategoryFilter] = useState<'all' | StoryCategory>('all');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [storyModalOpen, setStoryModalOpen] = useState(false);

  // Auth form state
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authOrigin, setAuthOrigin] = useState('');

  // Story form state
  const [storyTitle, setStoryTitle] = useState('');
  const [storyCategory, setStoryCategory] = useState<StoryCategory>('village');
  const [storyBody, setStoryBody] = useState('');
  const [storyImage, setStoryImage] = useState<string | undefined>(undefined);

  // Comments & sharing UI state
  const [openCommentsId, setOpenCommentsId] = useState<string | null>(null);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [copiedStoryId, setCopiedStoryId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STORIES_KEY, JSON.stringify(stories));
    } catch {
      // Ignore storage quota errors
    }
  }, [stories]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_USER_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  const filteredStories = useMemo(() => {
    if (categoryFilter === 'all') return stories;
    return stories.filter((s) => s.category === categoryFilter);
  }, [stories, categoryFilter]);

  const handleAuthSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!authEmail.trim()) return;
    const displayName =
      authName.trim() || authEmail.split('@')[0] || (lang === 'ar' ? 'ضيف الجذور' : 'Guest');
    const originText =
      authOrigin.trim() || (lang === 'ar' ? 'الشتات / فلسطين' : 'Palestine / Diaspora');

    setUser({
      id: `user-${Date.now()}`,
      name: displayName,
      email: authEmail.trim(),
      origin: originText,
    });
    setAuthModalOpen(false);
    setAuthName('');
    setAuthEmail('');
    setAuthOrigin('');
  };

  const handleDemoAuth = () => {
    setUser({
      id: 'user-demo',
      name: lang === 'ar' ? 'ليلى المقدسي' : 'Layla Al-Maqdisi',
      email: 'layla@radici-archive.org',
      origin: lang === 'ar' ? 'القدس / عمّان' : 'Jerusalem / Amman',
    });
    setAuthModalOpen(false);
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setStoryImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePublishStory = (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    if (!storyTitle.trim() || !storyBody.trim()) return;

    const newStory: CommunityStory = {
      id: `story-${Date.now()}`,
      title: storyTitle.trim(),
      category: storyCategory,
      authorName: user.name,
      authorOrigin: user.origin,
      content: storyBody.trim(),
      imageDataUrl: storyImage,
      witnessCount: 1,
      witnessedByMe: true,
      createdAt: new Date().toISOString().slice(0, 10),
      comments: [],
    };

    setStories((prev) => [newStory, ...prev]);
    setStoryTitle('');
    setStoryBody('');
    setStoryImage(undefined);
    setStoryModalOpen(false);
  };

  const toggleWitness = (storyId: string) => {
    setStories((prev) =>
      prev.map((s) => {
        if (s.id !== storyId) return s;
        const already = Boolean(s.witnessedByMe);
        return {
          ...s,
          witnessedByMe: !already,
          witnessCount: already ? Math.max(0, s.witnessCount - 1) : s.witnessCount + 1,
        };
      }),
    );
  };

  const handleAddComment = (storyId: string, e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    const draft = (commentDrafts[storyId] || '').trim();
    if (!draft) return;

    setStories((prev) =>
      prev.map((s) => {
        if (s.id !== storyId) return s;
        return {
          ...s,
          comments: [
            ...s.comments,
            {
              id: `cmt-${Date.now()}`,
              authorName: user.name,
              authorOrigin: user.origin,
              text: draft,
              createdAt: new Date().toISOString().slice(0, 10),
            },
          ],
        };
      }),
    );
    setCommentDrafts((prev) => ({ ...prev, [storyId]: '' }));
  };

  const handleShare = async (story: CommunityStory) => {
    const shareUrl = `${window.location.origin}/#voices`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: story.title,
          text: `${story.title} — RADICI`,
          url: shareUrl,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${story.title} — ${shareUrl}`);
      }
    } catch {
      // User cancelled share or clipboard blocked
    }
    setCopiedStoryId(story.id);
    setTimeout(() => {
      setCopiedStoryId((curr) => (curr === story.id ? null : curr));
    }, 2200);
  };

  return (
    <section id="voices" className="py-16 lg:py-24 bg-[#EFECE4]/65 dark:bg-[#161916]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Account Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#8B1E1E] dark:text-[#C5A059]">
              {t.communitySection.kicker}
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2] text-balance">
              {t.communitySection.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4D5149] dark:text-[#B4B0A6] leading-relaxed">
              {t.communitySection.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            {user ? (
              <>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/80 dark:bg-[#1F231F] border border-[#2C3E2D]/15 dark:border-white/12 text-xs text-[#2C3E2D] dark:text-[#EDEAE2]">
                  <UserCheck className="w-4 h-4 text-[#C5A059]" />
                  <span>
                    {t.communitySection.loggedInAs}: <strong>{user.name}</strong> ({user.origin})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setUser(null)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-[#2C3E2D]/20 dark:border-white/15 text-[#4D5149] dark:text-[#B4B0A6] hover:text-[#8B1E1E] cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{t.communitySection.signOutBtn}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border border-[#2C3E2D]/25 dark:border-[#C5A059]/35 text-[#2C3E2D] dark:text-[#C5A059] hover:bg-[#2C3E2D]/8 dark:hover:bg-[#C5A059]/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                <LogIn className="w-4 h-4" />
                <span>{t.communitySection.signInBtn}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => (user ? setStoryModalOpen(true) : setAuthModalOpen(true))}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#8B1E1E] text-[#F7F4EE] hover:bg-[#751818] transition-colors cursor-pointer whitespace-nowrap"
            >
              <PenLine className="w-4 h-4" />
              <span>{t.communitySection.shareStoryBtn}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#E3DDD0] dark:bg-[#1D201D] border border-[#2C3E2D]/10 dark:border-white/10 w-fit max-w-full overflow-x-auto">
          {(
            [
              { id: 'all', label: t.communitySection.allCategories },
              { id: 'village', label: t.communitySection.categories.village },
              { id: 'steadfastness', label: t.communitySection.categories.steadfastness },
              { id: 'nakba', label: t.communitySection.categories.nakba },
              { id: 'message', label: t.communitySection.categories.message },
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                categoryFilter === cat.id
                  ? 'bg-[#2C3E2D] text-[#F7F4EE] dark:bg-[#C5A059] dark:text-[#121412] shadow-sm'
                  : 'text-[#3F433C] dark:text-[#B4B0A6] hover:text-[#1C1D1B] dark:hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredStories.map((story) => {
            const commentsOpen = openCommentsId === story.id;
            return (
              <article
                key={story.id}
                className="rounded-2xl border border-[#2C3E2D]/14 dark:border-white/12 bg-white/85 dark:bg-[#191C19]/95 p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="text-xs text-[#5D6158] dark:text-[#A39F94] flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#8B1E1E] dark:text-[#C5A059]">
                      {t.communitySection.categories[story.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{story.authorName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{story.authorOrigin}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{story.createdAt}</span>
                  </div>

                  <h3 className="mt-2 font-editorial text-2xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2]">
                    {story.title}
                  </h3>

                  {story.imageDataUrl && (
                    <div className="mt-4 overflow-hidden rounded-xl border border-[#2C3E2D]/10 dark:border-white/10 max-h-60">
                      <img
                        src={story.imageDataUrl}
                        alt={story.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3A3D37] dark:text-[#D5D1C7]">
                    {story.content}
                  </p>
                </div>

                {/* Action Bar: We Witness / Comments / Share */}
                <div className="pt-4 border-t border-[#2C3E2D]/10 dark:border-white/10 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleWitness(story.id)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          story.witnessedByMe
                            ? 'bg-[#2C3E2D] text-[#F7F4EE] dark:bg-[#C5A059] dark:text-[#121412]'
                            : 'bg-[#F7F4EE] dark:bg-[#232723] text-[#2C3E2D] dark:text-[#EDEAE2] border border-[#2C3E2D]/20 dark:border-white/15 hover:border-[#C5A059]'
                        }`}
                      >
                        <HeartHandshake className="w-4 h-4" />
                        <span>
                          {story.witnessedByMe
                            ? t.communitySection.witnessedBtn
                            : t.communitySection.witnessBtn}
                        </span>
                        <span className="tabular-nums opacity-85">({story.witnessCount})</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenCommentsId((curr) => (curr === story.id ? null : story.id))
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#F7F4EE] dark:bg-[#232723] text-[#3F433C] dark:text-[#D5D1C7] border border-[#2C3E2D]/15 dark:border-white/12 hover:border-[#2C3E2D] cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{t.communitySection.commentsLabel}</span>
                        <span className="tabular-nums">({story.comments.length})</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleShare(story)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#4D5149] dark:text-[#B4B0A6] hover:text-[#2C3E2D] dark:hover:text-[#C5A059] cursor-pointer"
                    >
                      {copiedStoryId === story.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#2C3E2D] dark:text-[#C5A059]" />
                          <span>{t.communitySection.copiedToast}</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          <span>{t.communitySection.shareBtn}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Solidarity Comments Drawer */}
                  {commentsOpen && (
                    <div className="rounded-xl bg-[#F7F4EE] dark:bg-[#131613] border border-[#2C3E2D]/10 dark:border-white/10 p-4 space-y-3">
                      {story.comments.length > 0 && (
                        <ul className="space-y-2.5">
                          {story.comments.map((c) => (
                            <li
                              key={c.id}
                              className="text-xs leading-relaxed pb-2.5 border-b border-[#2C3E2D]/8 dark:border-white/8 last:border-none last:pb-0"
                            >
                              <div className="font-semibold text-[#2C3E2D] dark:text-[#C5A059]">
                                {c.authorName} · <span className="font-normal opacity-80">{c.authorOrigin}</span>
                              </div>
                              <p className="mt-1 text-[#3A3D37] dark:text-[#D5D1C7]">{c.text}</p>
                            </li>
                          ))}
                        </ul>
                      )}

                      <form
                        onSubmit={(e) => handleAddComment(story.id, e)}
                        className="flex items-center gap-2"
                      >
                        <input
                          type="text"
                          value={commentDrafts[story.id] || ''}
                          onChange={(e) =>
                            setCommentDrafts((prev) => ({ ...prev, [story.id]: e.target.value }))
                          }
                          placeholder={t.communitySection.addCommentPlaceholder}
                          className="flex-1 px-3 py-2 rounded-lg text-xs bg-white dark:bg-[#1D201D] border border-[#2C3E2D]/18 dark:border-white/15 text-[#1C1D1B] dark:text-[#EDEAE2] focus:outline-none focus:border-[#C5A059]"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#2C3E2D] text-[#F7F4EE] dark:bg-[#C5A059] dark:text-[#121412] cursor-pointer"
                        >
                          {t.communitySection.sendComment}
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Authentication Modal */}
      {authModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.communitySection.authModalTitle}
        >
          <div className="w-full max-w-md rounded-2xl bg-[#F7F4EE] dark:bg-[#191C19] border border-[#2C3E2D]/20 dark:border-[#C5A059]/25 p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#2C3E2D]/10 dark:border-white/10">
              <h3 className="font-editorial text-xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2]">
                {t.communitySection.authModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                aria-label="Close"
                className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 flex gap-1 p-1 rounded-lg bg-[#EAE5DA] dark:bg-[#232723]">
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className={`flex-1 py-2 text-xs font-semibold rounded-md cursor-pointer ${
                  authMode === 'register'
                    ? 'bg-[#2C3E2D] text-white dark:bg-[#C5A059] dark:text-[#121412]'
                    : 'text-[#4D5149] dark:text-[#B4B0A6]'
                }`}
              >
                {t.communitySection.authTabRegister}
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-2 text-xs font-semibold rounded-md cursor-pointer ${
                  authMode === 'login'
                    ? 'bg-[#2C3E2D] text-white dark:bg-[#C5A059] dark:text-[#121412]'
                    : 'text-[#4D5149] dark:text-[#B4B0A6]'
                }`}
              >
                {t.communitySection.authTabLogin}
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="mt-4 space-y-3.5">
              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-medium mb-1 text-[#3A3D37] dark:text-[#D5D1C7]">
                    {t.communitySection.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white dark:bg-[#121412] border border-[#2C3E2D]/20 dark:border-white/15 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium mb-1 text-[#3A3D37] dark:text-[#D5D1C7]">
                  {t.communitySection.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white dark:bg-[#121412] border border-[#2C3E2D]/20 dark:border-white/15 focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-medium mb-1 text-[#3A3D37] dark:text-[#D5D1C7]">
                    {t.communitySection.originLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={authOrigin}
                    onChange={(e) => setAuthOrigin(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white dark:bg-[#121412] border border-[#2C3E2D]/20 dark:border-white/15 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg text-xs font-semibold bg-[#2C3E2D] text-[#F7F4EE] dark:bg-[#C5A059] dark:text-[#121412] hover:opacity-95 cursor-pointer"
              >
                {t.communitySection.submitAuth}
              </button>

              <button
                type="button"
                onClick={handleDemoAuth}
                className="w-full py-2 rounded-lg text-xs font-medium border border-[#2C3E2D]/20 dark:border-white/15 text-[#4D5149] dark:text-[#B4B0A6] hover:text-[#1C1D1B] dark:hover:text-white cursor-pointer"
              >
                {t.communitySection.demoFill}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Publish Story Modal */}
      {storyModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.communitySection.storyModalTitle}
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#F7F4EE] dark:bg-[#191C19] border border-[#2C3E2D]/20 dark:border-[#C5A059]/25 p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#2C3E2D]/10 dark:border-white/10">
              <h3 className="font-editorial text-xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2]">
                {t.communitySection.storyModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setStoryModalOpen(false)}
                aria-label="Close"
                className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handlePublishStory} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1 text-[#3A3D37] dark:text-[#D5D1C7]">
                  {t.communitySection.storyTitleLabel}
                </label>
                <input
                  type="text"
                  required
                  value={storyTitle}
                  onChange={(e) => setStoryTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white dark:bg-[#121412] border border-[#2C3E2D]/20 dark:border-white/15 focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1 text-[#3A3D37] dark:text-[#D5D1C7]">
                  {t.communitySection.storyCategoryLabel}
                </label>
                <select
                  value={storyCategory}
                  onChange={(e) => setStoryCategory(e.target.value as StoryCategory)}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white dark:bg-[#121412] border border-[#2C3E2D]/20 dark:border-white/15 focus:outline-none focus:border-[#C5A059]"
                >
                  <option value="village">{t.communitySection.categories.village}</option>
                  <option value="steadfastness">{t.communitySection.categories.steadfastness}</option>
                  <option value="nakba">{t.communitySection.categories.nakba}</option>
                  <option value="message">{t.communitySection.categories.message}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1 text-[#3A3D37] dark:text-[#D5D1C7]">
                  {t.communitySection.storyBodyLabel}
                </label>
                <textarea
                  rows={4}
                  required
                  value={storyBody}
                  onChange={(e) => setStoryBody(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white dark:bg-[#121412] border border-[#2C3E2D]/20 dark:border-white/15 focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-[#2C3E2D]/20 dark:border-white/15 cursor-pointer hover:bg-black/5 dark:hover:bg-white/5">
                  <ImagePlus className="w-4 h-4 text-[#C5A059]" />
                  <span>{t.communitySection.storyImageLabel}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                {storyImage && (
                  <img
                    src={storyImage}
                    alt="Preview"
                    className="mt-3 max-h-36 rounded-lg border border-[#2C3E2D]/15"
                  />
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStoryModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium border border-[#2C3E2D]/20 dark:border-white/15 cursor-pointer"
                >
                  {t.communitySection.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-semibold bg-[#8B1E1E] text-[#F7F4EE] hover:bg-[#741818] cursor-pointer"
                >
                  {t.communitySection.publishStory}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
