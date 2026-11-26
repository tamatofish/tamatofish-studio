'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SiteNav } from '@/components/site-nav';

const MOC_PRODUCTS = [
  {
    id: 'mammoth-ifv',
    name: '“猛犸”步战车套装',
    desc: '还原游戏内标志性的重装甲单位，展现极致的重工业压迫感。',
    price: '¥ 169 起',
    basePrice: 169,
    status: '现货',
    images: ['[ 猛犸步战车 - 基础款 ]', '[ 猛犸步战车 - 进阶款 ]', '[ 猛犸步战车 - 豪华款 ]'],
    variants: [
      {
        id: 'basic',
        name: '基础款',
        price: 169,
        imageIndex: 0,
        standard: ['“猛犸”步战车 X1'],
        addons: [
          { id: 'manual', name: '纸质说明书', price: 10 },
          { id: 'fuel', name: '加油设施', price: 19 },
        ],
      },
      {
        id: 'advanced',
        name: '进阶款',
        price: 229,
        imageIndex: 1,
        standard: ['“猛犸”步战车 X1', 'A.R.C特遣队员 X5', '纸质说明书'],
        addons: [
          { id: 'fuel', name: '加油设施', price: 19 },
        ],
      },
      {
        id: 'deluxe',
        name: '豪华款',
        tag: '限量发售',
        price: 999,
        imageIndex: 2,
        standard: ['“猛犸”步战车（LEGO版本）X1', 'A.R.C特遣队员 X5', '纸质说明书', '加油设施'],
        addons: [
          { id: 'power', name: '动力套件', price: 349 },
          { id: 'light', name: '灯光套件', price: 229 },
        ],
      },
    ],
    specs: [
      { label: '零件数量', value: '1450+ 颗粒' },
      { label: '成品尺寸', value: '长 38cm × 宽 22cm × 高 18cm' },
      { label: '特殊件', value: '含定制印刷件、专属金属铭牌' },
    ],
    lore: {
      title: '背景起源',
      desc: '为了解决传统的履带式主战坦克在复杂的高原与湿地地形中暴露出机动性不足和后勤维护困难的问题，A.M.B研发团队于2030年2月设计研发了“猛犸”原型车。',
      points: [
        '设计团队采用了 4轴8轮全驱底盘，并在此基础上堆砌了极其夸张的火力系统。',
        '主武器：“陶瓷”125毫米口径速射火炮，射速高达每分钟75发',
        '副武器：两具“响尾蛇”激光制导导弹',
        '对空武器：35毫米双管机炮，射速每分钟700发',
        '主动防御系统：ARS激光干扰系统',
        '烟雾系统：6具ARS烟雾发生器',
      ],
    },
    archiveSpecs: [
      { label: '装备代号', value: '猛犸' },
      { label: '所属阵营', value: 'A.R.C' },
      { label: '分类', value: '8x8 轮式重型步兵战车' },
      { label: '战斗全重', value: '36.5 吨' },
      { label: '研发代号', value: 'Project Ankylosaur（甲龙工程）' },
    ],
  },
  {
    id: 'mako-usv',
    name: '“灰鲭鲨”无人艇套装',
    desc: '基于硬核生存设定打造的流线型高速水面载具。',
    price: '¥ 529',
    basePrice: 529,
    status: '预售',
    images: ['[ 水面航行图 ]', '[ 舱盖开合展示 ]'],
    variants: [
      { id: 'standard', name: '标准版', price: 529, standard: ['无人艇模型 X1'], addons: [{ id: 'battery', name: '备用高压电池', price: 79 }] },
    ],
    specs: [
      { label: '零件数量', value: '780+ 颗粒' },
      { label: '成品尺寸', value: '长 45cm × 宽 12cm × 高 9cm' },
    ],
    lore: {
      title: '背景起源',
      desc: '“大洋深处的幽灵，猎杀于无形。”由 A.M.B 实验室研发的无人水面载具。',
      points: [], // 修复报错：即使为空也要提供数组
    },
  },
  {
    id: 'super-eagle-vtol',
    name: '“超级鹰”VTOL套装',
    desc: '兼具垂直起降与高速巡航能力的空中霸主。',
    price: '¥ 799',
    basePrice: 799,
    status: '现货',
    images: ['[ 飞行姿态图 ]', '[ 引擎倾转特写 ]'],
    variants: [
      { id: 'standard', name: '标准版', price: 799, standard: ['飞行器模型 X1'], addons: [{ id: 'stand', name: '透明飞行支架', price: 39 }] },
    ],
    specs: [
      { label: '零件数量', value: '1100+ 颗粒' },
      { label: '成品尺寸', value: '翼展 40cm × 机长 35cm' },
    ],
    lore: {
      title: '背景起源',
      desc: '“制空权的绝对掌控者。”具备垂直起降能力的高速战术飞行器。',
      points: [], // 修复报错
    },
  },
];

const CUSTOM_STEPS = [
  { step: '01', title: '需求沟通', desc: '告诉我们你想要定制的 IP 形象、游戏场景或个人专属造型。' },
  { step: '02', title: '图纸设计', desc: '由工作室设计师绘制专属 MOC 图纸，确认造型与零件数量。' },
  { step: '03', title: '零件采购', desc: '精选高品质兼容积木零件，确保拼搭手感与色彩还原度。' },
  { step: '04', title: '代拼发货', desc: '提供实体代拼服务，完成拼搭并妥善包装发货，收到即可展示。' },
];

export default function MerchPage() {
  const [changelogOpen, setChangelogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'details' | 'lore'>('details');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [isConfiguring, setIsConfiguring] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState<string>('basic');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  useEffect(() => {
    if (selectedProduct || isConfiguring) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProduct, isConfiguring]);

  const openModal = (product: any) => {
    setSelectedProduct(product);
    setActiveTab('details');
    setCurrentImageIndex(0); 
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setIsConfiguring(false);
  };

  const handleOpenConfig = () => {
    const firstVariant = selectedProduct.variants[0];
    setSelectedVariantId(firstVariant.id);
    if (firstVariant.imageIndex !== undefined) {
      setCurrentImageIndex(firstVariant.imageIndex);
    }
    setSelectedAddons([]);
    setIsConfiguring(true);
  };

  const handleSelectVariant = (v: any) => {
    setSelectedVariantId(v.id);
    setSelectedAddons([]);
    if (v.imageIndex !== undefined) {
      setCurrentImageIndex(v.imageIndex);
    }
  };

  const currentVariant = selectedProduct?.variants.find((v: any) => v.id === selectedVariantId);
  const basePrice = currentVariant?.price || 0;
  const addonsTotal = selectedAddons.reduce((acc, addonId) => {
    const addon = currentVariant?.addons.find((a: any) => a.id === addonId);
    return acc + (addon?.price || 0);
  }, 0);
  const finalTotal = basePrice + addonsTotal;

  const toggleAddon = (addonId: string) => {
    setSelectedAddons(prev => 
      prev.includes(addonId) ? prev.filter(id => id !== addonId) : [...prev, addonId]
    );
  };

  return (
    <div className="min-h-screen bg-[#f2f3f5] font-sans text-[#1b1c1e] antialiased">
      <SiteNav entered={true} onOpenChangelog={() => setChangelogOpen(true)} />

      <section className="relative flex min-h-[400px] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#eceef0] via-[#f0f1f3] to-[#f5f6f7] px-6 pt-24 pb-16 text-center">
        <p className="text-[11px] font-light tracking-[0.5em] text-[#a3a6ac]">TAMATOFISH MERCH</p>
        <h1 className="mt-6 text-3xl font-light tracking-[0.28em] text-[#1b1c1e] sm:text-4xl">
          实体周边 · MOC 积木
        </h1>
        <p className="mt-6 max-w-xl text-[13px] font-light leading-7 text-[#9b9ea4]">
          我们将游戏世界的硬核美学，以积木的形式在现实中重构。
        </p>
        <div className="mt-10 h-px w-16 bg-[#e8704a]" />
      </section>

      <section className="border-y border-[#e3e4e8] bg-[#fbfbfc]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="text-xs font-light tracking-[0.4em] text-[#b9bcc2]">OFFICIAL GOODS</p>
              <h2 className="mt-3 text-2xl font-light tracking-[0.2em] text-[#1b1c1e]">官方积木套装</h2>
            </div>
            <Link href="/" className="hidden text-xs font-light tracking-wider text-[#85888e] transition-colors hover:text-[#1b1c1e] sm:block">
              ← 返回首页
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {MOC_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="group relative flex flex-col overflow-hidden border border-[#e3e4e8] bg-white transition-all duration-300 hover:border-[#d4d6da] hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.08)]"
              >
                <div className="flex aspect-[4/3] items-center justify-center bg-[#f5f6f7]">
                  <span className="text-xs font-light tracking-widest text-[#b9bcc2]">[ MOC 图片 ]</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-light tracking-wider text-[#1b1c1e]">{product.name}</h3>
                    <span className="mt-1 shrink-0 rounded-sm bg-[#f5f6f7] px-2 py-0.5 text-[10px] font-light tracking-wider text-[#85888e]">
                      {product.status}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-xs font-light leading-6 text-[#55585e]">{product.desc}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-sm font-light text-[#1b1c1e]">{product.price}</span>
                    <button 
                      onClick={() => openModal(product)}
                      className="flex items-center gap-2 border border-[#1b1c1e] bg-[#1b1c1e] px-4 py-2 text-[11px] font-light tracking-[0.2em] text-white transition-colors hover:bg-transparent hover:text-[#1b1c1e]"
                    >
                      查看详情
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fbfbfc]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
            <div>
              <p className="text-xs font-light tracking-[0.4em] text-[#b9bcc2]">CUSTOM SERVICE</p>
              <h2 className="mt-3 text-2xl font-light tracking-[0.2em] text-[#1b1c1e]">专属定制</h2>
              <div className="mt-4 h-px w-10 bg-[#e8704a]" />
              <button className="mt-8 flex items-center justify-center border border-[#1b1c1e] bg-[#1b1c1e] px-6 py-3 text-[11px] font-light tracking-[0.2em] text-white transition-all hover:bg-transparent hover:text-[#1b1c1e]">
                提交定制需求
              </button>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              {CUSTOM_STEPS.map((step) => (
                <div key={step.step} className="relative border-l border-[#e3e4e8] pl-6">
                  <span className="absolute -left-[3px] top-2 h-1.5 w-1.5 rounded-full bg-[#e8704a]" />
                  <p className="text-xs font-light tracking-[0.3em] text-[#b9bcc2]">{step.step}</p>
                  <h3 className="mt-2 text-lg font-light tracking-wider text-[#1b1c1e]">{step.title}</h3>
                  <p className="mt-3 text-xs font-light leading-6 text-[#55585e]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0a0a0b] text-[#8a8a8f]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center">
          <p className="text-[11px] font-light tracking-wider text-[#55555a]">
            © 2026 番茄鱼工作室 TAMATOFISH STUDIO
          </p>
          <Link href="/" className="text-xs font-light tracking-wider text-[#8a8a8f] transition-colors hover:text-white">
            ← 返回首页
          </Link>
        </div>
      </footer>

      {/* 第一层弹窗：商品详情 */}
      {selectedProduct && !isConfiguring && (
        <div onClick={closeModal} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity duration-300">
          <div onClick={(e) => e.stopPropagation()} className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl md:h-[650px] md:flex-row">
            <button onClick={closeModal} className="absolute right-2 top-2 z-50 flex h-10 w-10 items-center justify-center rounded-full text-[#b9bcc2] transition-colors hover:bg-[#f5f6f7] hover:text-[#1b1c1e]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>

            <div className="relative flex w-full flex-col bg-[#f8f9fa] p-8 md:w-1/2 md:p-10 md:h-full">
              <div className="shrink-0">
                <p className="text-[10px] font-light tracking-[0.4em] text-[#b9bcc2]">{selectedProduct.status} · OFFICIAL MOC</p>
                <h2 className="mt-3 text-2xl font-light tracking-wider text-[#1b1c1e]">{selectedProduct.name}</h2>
              </div>
              
              <div className="relative mt-8 mb-10 flex flex-1 items-center justify-center group/carousel">
                <button onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? selectedProduct.images.length - 1 : prev - 1))} className="absolute left-0 top-1/2 z-10 -ml-3 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full transition-all hover:bg-white/50 md:opacity-0 md:group-hover/carousel:opacity-100">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm backdrop-blur"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg></div>
                </button>
                <div key={currentImageIndex} className="flex aspect-square w-full max-w-sm items-center justify-center border border-[#e3e4e8] bg-white transition-all duration-500 animate-in fade-in zoom-in-95">
                  <span className="text-sm font-light tracking-widest text-[#b9bcc2]">{selectedProduct.images[currentImageIndex]}</span>
                </div>
                <button onClick={() => setCurrentImageIndex((prev) => (prev === selectedProduct.images.length - 1 ? 0 : prev + 1))} className="absolute right-0 top-1/2 z-10 -mr-3 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full transition-all hover:bg-white/50 md:opacity-0 md:group-hover/carousel:opacity-100">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm backdrop-blur"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg></div>
                </button>
                <div className="absolute -bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-1">
                  {selectedProduct.images.map((_: any, idx: number) => (
                    <button key={idx} onClick={() => setCurrentImageIndex(idx)} className="group/dot flex h-8 w-8 items-center justify-center">
                      <span className={`block rounded-full transition-all duration-300 ${currentImageIndex === idx ? 'h-1.5 w-6 bg-[#e8704a]' : 'h-1.5 w-1.5 bg-[#d4d6da] group-hover/dot:bg-[#b9bcc2]'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-auto shrink-0 pt-4">
                <p className="text-xs font-light text-[#9b9ea4]">官方售价</p>
                <p className="mt-1 text-2xl font-light text-[#1b1c1e]">{selectedProduct.price}</p>
              </div>
            </div>

            <div className="flex w-full flex-col bg-white p-8 md:w-1/2 md:p-10 md:h-full">
              <div className="relative flex shrink-0 gap-2 border-b border-[#e3e4e8] pb-4">
                <button onClick={() => setActiveTab('details')} className={`flex-1 py-2 text-center text-sm font-light tracking-[0.1em] transition-colors duration-300 ${activeTab === 'details' ? 'text-[#1b1c1e]' : 'text-[#9b9ea4]'}`}>模型详情</button>
                <button onClick={() => setActiveTab('lore')} className={`flex-1 py-2 text-center text-sm font-light tracking-[0.1em] transition-colors duration-300 ${activeTab === 'lore' ? 'text-[#1b1c1e]' : 'text-[#9b9ea4]'}`}>装备档案</button>
                <span className="absolute bottom-[-1px] left-0 h-[2px] w-1/2 bg-[#e8704a] transition-transform duration-300 ease-out" style={{ transform: `translateX(${activeTab === 'details' ? '0%' : '100%'})` }} />
              </div>

              <div className="mt-8 flex-1 overflow-y-auto pr-2">
                {activeTab === 'details' ? (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    {selectedProduct.specs.map((spec: any, idx: number) => (
                      <div key={idx} className="flex flex-col gap-1 border-b border-[#f5f6f7] pb-4 last:border-0">
                        <span className="text-[11px] font-light tracking-wider text-[#9b9ea4]">{spec.label}</span>
                        <span className="text-sm font-light text-[#1b1c1e]">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="animate-in fade-in duration-300 pb-4">
                    {selectedProduct.archiveSpecs && (
                      <div className="mb-8 grid grid-cols-2 gap-x-4 gap-y-5 rounded-lg bg-[#f8f9fa] p-5">
                        {selectedProduct.archiveSpecs.map((spec: any, idx: number) => (
                          <div key={idx} className="flex flex-col gap-1.5">
                            <span className="text-[11px] font-light text-[#9b9ea4]">{spec.label}</span>
                            <span className="text-[13px] font-normal text-[#1b1c1e]">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <div className="space-y-4">
                      {selectedProduct.lore?.title && (
                        <h4 className="flex items-center gap-2 text-sm font-normal tracking-wider text-[#1b1c1e]">
                          <span className="h-3 w-1 bg-[#e8704a]" />
                          【{selectedProduct.lore.title}】
                        </h4>
                      )}
                      <p className="text-[13px] font-light leading-7 text-[#55585e]">
                        {selectedProduct.lore?.desc}
                      </p>
                      {/* 👇 修复：安全判定数组是否存在以及是否有长度 */}
                      {selectedProduct.lore?.points && selectedProduct.lore.points.length > 0 && (
                        <ul className="mt-4 space-y-3">
                          {selectedProduct.lore.points.map((point: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-2.5 text-[13px] font-light leading-6 text-[#55585e]">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#b9bcc2]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-auto shrink-0 pt-6">
                <button onClick={handleOpenConfig} className="flex w-full items-center justify-end gap-3 bg-[#1b1c1e] px-10 py-4 text-[12px] font-light tracking-[0.2em] text-white transition-all hover:bg-[#e8704a] hover:shadow-lg">
                  立即购买
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 第二层弹窗：选购与配置 */}
      {selectedProduct && isConfiguring && (
        <div className="fixed inset-0 z-[110] flex flex-col bg-[#f2f3f5] animate-in slide-in-from-bottom-8 duration-300">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#e3e4e8] bg-white px-6">
            <div className="flex items-center gap-4">
              <button onClick={() => setIsConfiguring(false)} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#f5f6f7]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <span className="text-sm font-light tracking-wider text-[#1b1c1e]">返回详情</span>
            </div>
            <span className="text-sm font-light tracking-wider text-[#1b1c1e]">选购配置</span>
            <div className="w-8"></div>
          </div>

          <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col overflow-hidden md:flex-row">
            {/* 左侧图片：跟随版本实时联动 */}
            <div className="flex flex-1 items-center justify-center bg-[#f8f9fa] p-10 md:w-1/2 border-b border-[#e3e4e8] md:border-b-0 md:border-r">
              <div className="relative flex aspect-square w-full max-w-md items-center justify-center border border-[#e3e4e8] bg-white shadow-sm transition-all duration-500 animate-in fade-in zoom-in-95" key={currentImageIndex}>
                <span className="text-sm font-light tracking-widest text-[#b9bcc2]">
                  {selectedProduct.images[currentImageIndex] || '[ 预览图 ]'}
                </span>
                <div className="absolute bottom-4 left-4 right-4 rounded-md bg-white/80 p-3 backdrop-blur">
                  <p className="text-[10px] text-[#9b9ea4]">当前配置</p>
                  <p className="text-xs font-light text-[#1b1c1e]">{currentVariant?.name} {selectedAddons.length > 0 ? `+ ${selectedAddons.length} 项配件` : ''}</p>
                </div>
              </div>
            </div>

            {/* 右侧选配区 */}
            <div className="flex w-full flex-col bg-white md:w-1/2 overflow-hidden">
              <div className="flex-1 overflow-y-auto p-8">
                <h2 className="text-2xl font-light tracking-wider text-[#1b1c1e]">{selectedProduct.name}</h2>
                <p className="mt-2 text-xs font-light text-[#85888e]">请选择您需要的版本与配件</p>

                <div className="mt-8">
                  <h3 className="text-sm font-light tracking-wider text-[#1b1c1e]">选择款式</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {selectedProduct.variants.map((v: any) => (
                      <div
                        key={v.id}
                        onClick={() => handleSelectVariant(v)}
                        className={`relative cursor-pointer rounded-xl border p-4 transition-all duration-200 ${
                          selectedVariantId === v.id 
                            ? 'border-[#e8704a] bg-[#e8704a]/5 ring-1 ring-[#e8704a]' 
                            : 'border-[#e3e4e8] bg-white hover:border-[#d4d6da]'
                        }`}
                      >
                        {v.tag && <span className="absolute -top-2 right-2 rounded-sm bg-[#1b1c1e] px-1.5 py-0.5 text-[9px] text-white">{v.tag}</span>}
                        <div className="flex flex-col gap-1">
                          <span className={`text-sm font-light ${selectedVariantId === v.id ? 'text-[#e8704a]' : 'text-[#1b1c1e]'}`}>{v.name}</span>
                          <span className="text-xs font-light text-[#85888e]">¥{v.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="text-sm font-light tracking-wider text-[#1b1c1e]">标配内容</h3>
                  <ul className="mt-3 space-y-2">
                    {currentVariant?.standard.map((item: string, idx: number) => (
                      <li key={idx} className="flex items-center gap-2 text-sm font-light text-[#55585e]">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#e8704a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {currentVariant?.addons.length > 0 && (
                  <div className="mt-8">
                    <h3 className="text-sm font-light tracking-wider text-[#1b1c1e]">可选配件</h3>
                    <div className="mt-3 flex flex-col gap-3">
                      {currentVariant.addons.map((addon: any) => {
                        const isSelected = selectedAddons.includes(addon.id);
                        return (
                          <div
                            key={addon.id}
                            onClick={() => toggleAddon(addon.id)}
                            className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-all duration-200 ${
                              isSelected ? 'border-[#1b1c1e] bg-[#fafafa]' : 'border-[#e3e4e8] bg-white hover:border-[#d4d6da]'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`flex h-5 w-5 items-center justify-center rounded border transition-colors ${isSelected ? 'border-[#1b1c1e] bg-[#1b1c1e]' : 'border-[#d4d6da] bg-white'}`}>
                                {isSelected && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                              </div>
                              <span className="text-sm font-light text-[#1b1c1e]">{addon.name}</span>
                            </div>
                            <span className="text-sm font-light text-[#1b1c1e]">+¥{addon.price}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="shrink-0 border-t border-[#e3e4e8] bg-white p-6">
                <div className="mb-4 flex items-end justify-between">
                  <span className="text-xs font-light text-[#9b9ea4]">预估总价</span>
                  <span className="text-3xl font-light text-[#e8704a]">¥ {finalTotal}</span>
                </div>
                <button className="flex w-full items-center justify-center gap-2 bg-[#1b1c1e] py-4 text-sm font-light tracking-[0.2em] text-white transition-all hover:bg-[#e8704a]">
                  确认订单
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}