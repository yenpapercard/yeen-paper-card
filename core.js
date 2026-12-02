(function () {
  const { useState, createContext } = React;
  const html = htm.bind(React.createElement);

  const AppContext = createContext(null);

  const ZALO_URL = 'https://zalo.me/0985062006';
  const PHONE_DISPLAY = '0985062006';

  const PALETTES = {
    sage_cream: {
      name: 'Xanh Sage & Kem',
      bg: '#FAF7F2',
      surface: '#FFFDF9',
      accent: '#4A6355',
      secondary: '#BFA16A',
      text: '#243B2F',
      border: '#D7DFD8'
    },
    pastel_blush: {
      name: 'Hồng Pastel & Trắng Sữa',
      bg: '#FDF6F6',
      surface: '#FFFDFD',
      accent: '#B5777A',
      secondary: '#7B9384',
      text: '#4B2F32',
      border: '#EED6D6'
    },
    warm_beige: {
      name: 'Be Ấm & Vàng Nhạt',
      bg: '#F4EDE2',
      surface: '#FDF9F3',
      accent: '#8B6D4B',
      secondary: '#5A7463',
      text: '#3A2E21',
      border: '#DFD1BE'
    },
    luxury_ivory: {
      name: 'Trắng Ngà & Ánh Kim',
      bg: '#FCFBF7',
      surface: '#FFFFFF',
      accent: '#243B2F',
      secondary: '#BFA16A',
      text: '#1F2B24',
      border: '#D7C7A3'
    }
  };

  const FONTS = {
    serif_classic: { name: 'Cormorant Serif (Thanh lịch)', family: "'Cormorant Garamond', Georgia, serif" },
    serif_romantic: { name: 'Dancing Script & Serif (Lãng mạn)', family: "'Dancing Script', 'Cormorant Garamond', cursive" },
    sans_modern: { name: 'Be Vietnam Pro (Hiện đại, Dễ đọc)', family: "'Be Vietnam Pro', sans-serif" }
  };

  function formatVND(amount) {
    const n = Number(amount || 0);
    return n.toLocaleString('vi-VN') + ' VNĐ';
  }

  async function apiFetch(path, options = {}) {
    const opts = {
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options
    };
    const res = await fetch('/api' + path, opts);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || ('Lỗi HTTP ' + res.status));
    }
    return data;
  }

  function MotifIllustration({ motif, accent, secondary }) {
    if (motif === 'floral_peony' || motif === 'floral_garden') {
      return html`
        <svg viewBox="0 0 220 56" style=${{ width: '170px', height: '44px', margin: '0 auto' }}>
          <path d="M20 30 Q65 10 110 28 Q155 10 200 30" fill="none" stroke=${accent} stroke-width="1.3" opacity="0.65" />
          <circle cx="110" cy="26" r="11" fill=${secondary} opacity="0.22" />
          <circle cx="98" cy="24" r="8" fill=${accent} opacity="0.25" />
          <circle cx="122" cy="24" r="8" fill=${accent} opacity="0.25" />
          <circle cx="110" cy="22" r="6" fill=${secondary} opacity="0.55" />
          <path d="M72 28 Q82 18 90 26 M148 28 Q138 18 130 26" fill="none" stroke=${accent} stroke-width="1.2" />
        </svg>
      `;
    }
    if (motif === 'gold_crest' || motif === 'wax_seal') {
      return html`
        <svg viewBox="0 0 200 56" style=${{ width: '160px', height: '44px', margin: '0 auto' }}>
          <line x1="15" y1="28" x2="72" y2="28" stroke=${secondary} stroke-width="1.1" />
          <circle cx="100" cy="28" r="18" fill="none" stroke=${secondary} stroke-width="1.4" />
          <circle cx="100" cy="28" r="14" fill="none" stroke=${accent} stroke-width="0.9" stroke-dasharray="3 2" />
          <text x="100" y="33" text-anchor="middle" fill=${accent} font-size="13" font-family="Georgia, serif" font-weight="700">YÊN</text>
          <line x1="128" y1="28" x2="185" y2="28" stroke=${secondary} stroke-width="1.1" />
        </svg>
      `;
    }
    return html`
      <svg viewBox="0 0 220 56" style=${{ width: '170px', height: '44px', margin: '0 auto' }}>
        <path d="M25 32 Q70 28 100 18 Q130 28 195 32" fill="none" stroke=${accent} stroke-width="1.2" opacity="0.7" />
        <ellipse cx="86" cy="21" rx="8" ry="3.5" transform="rotate(-24 86 21)" fill=${accent} opacity="0.28" />
        <ellipse cx="102" cy="17" rx="7" ry="3.2" transform="rotate(14 102 17)" fill=${secondary} opacity="0.45" />
        <ellipse cx="118" cy="21" rx="8" ry="3.5" transform="rotate(24 118 21)" fill=${accent} opacity="0.28" />
        <circle cx="100" cy="28" r="3" fill=${secondary} />
      </svg>
    `;
  }

  function CardArtwork({
    title = 'Lễ Thành Hôn',
    eventType = 'Thiệp cưới',
    brideName = 'Minh Anh',
    groomName = 'Hoàng Nam',
    hostName = '',
    eventDate = '2026-12-20',
    eventTime = '18:00',
    venue = 'Trung tâm Tiệc cưới Vườn Lan, TP.HCM',
    invitationText = 'Trân trọng kính mời Quý vị đến chung vui cùng gia đình chúng tôi.',
    guestName = '',
    photoData = '',
    colorTheme = 'sage_cream',
    fontFamily = 'serif_classic',
    motif = 'botanical_sage',
    compact = false
  }) {
    const pal = PALETTES[colorTheme] || PALETTES.sage_cream;
    const fnt = FONTS[fontFamily] || FONTS.serif_classic;
    const isCouple = eventType === 'Thiệp cưới' || eventType === 'Thiệp kỷ niệm' || (brideName && groomName);
    const displayNames = isCouple
      ? `${brideName || 'Cô Dâu'} & ${groomName || 'Chú Rể'}`
      : (hostName || title);

    const formattedDate = eventDate
      ? eventDate.split('-').reverse().join(' / ')
      : '20 / 12 / 2026';

    return html`
      <div
        style=${{
          background: pal.surface,
          border: `1.5px solid ${pal.border}`,
          borderRadius: compact ? '14px' : '22px',
          padding: compact ? '18px 14px' : '32px 26px',
          width: '100%',
          maxWidth: compact ? '270px' : '440px',
          margin: '0 auto',
          position: 'relative',
          boxShadow: '0 14px 36px rgba(36, 59, 47, 0.08)',
          color: pal.text,
          textAlign: 'center',
          overflow: 'hidden'
        }}
      >
        <div
          style=${{
            border: `1px solid ${pal.secondary}`,
            borderRadius: compact ? '10px' : '16px',
            padding: compact ? '14px 12px' : '26px 20px',
            background: `linear-gradient(180deg, ${pal.bg} 0%, ${pal.surface} 100%)`
          }}
        >
          <div style=${{ fontSize: compact ? '10px' : '11.5px', letterSpacing: '0.18em', textTransform: 'uppercase', color: pal.accent, fontWeight: 700, marginBottom: '6px' }}>
            ${eventType} • YÊN PAPER & CARD
          </div>

          <${MotifIllustration} motif=${motif} accent=${pal.accent} secondary=${pal.secondary} />

          ${guestName ? html`
            <div style=${{
              margin: compact ? '6px auto' : '12px auto',
              padding: compact ? '4px 10px' : '7px 14px',
              background: pal.bg,
              border: `1px dashed ${pal.secondary}`,
              borderRadius: '999px',
              display: 'inline-block',
              fontSize: compact ? '11px' : '13px',
              fontWeight: 600,
              color: pal.accent
            }}>
              Trân trọng kính mời: <strong>${guestName}</strong>
            </div>
          ` : null}

          ${photoData && !compact ? html`
            <div style=${{ margin: '12px auto', width: '124px', height: '124px', borderRadius: '50%', overflow: 'hidden', border: `2px solid ${pal.secondary}`, boxShadow: '0 6px 18px rgba(0,0,0,0.08)' }}>
              <img src=${photoData} alt="Ảnh sự kiện" style=${{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ` : null}

          <div
            style=${{
              fontFamily: fnt.family,
              fontSize: compact ? '21px' : '32px',
              fontWeight: 700,
              lineHeight: 1.2,
              color: pal.text,
              margin: compact ? '8px 0 6px' : '12px 0 10px'
            }}
          >
            ${displayNames}
          </div>

          <div style=${{ fontSize: compact ? '11.5px' : '13.5px', color: pal.accent, fontWeight: 600, marginBottom: '10px' }}>
            ${title}
          </div>

          ${!compact ? html`
            <p style=${{ fontSize: '13.5px', color: '#56605a', margin: '0 auto 16px', maxWidth: '340px', lineHeight: 1.55 }}>
              ${invitationText}
            </p>
          ` : null}

          <div
            style=${{
              borderTop: `1px solid ${pal.border}`,
              borderBottom: `1px solid ${pal.border}`,
              padding: compact ? '8px 4px' : '12px 8px',
              margin: compact ? '8px 0' : '14px 0',
              fontSize: compact ? '11px' : '13px'
            }}
          >
            <div style=${{ fontWeight: 700, color: pal.text }}>
              ${eventTime || '18:00'} • Ngày ${formattedDate}
            </div>
            <div style=${{ color: '#5f6862', marginTop: '3px', fontSize: compact ? '10.5px' : '12.5px' }}>
              ${venue || 'Địa điểm tổ chức sự kiện'}
            </div>
          </div>

          <div style=${{ fontSize: compact ? '9.5px' : '11px', letterSpacing: '0.12em', color: pal.secondary, textTransform: 'uppercase', fontWeight: 700 }}>
            Lưu giữ khoảnh khắc • Gửi trao lời yêu thương
          </div>
        </div>
      </div>
    `;
  }

  /* --- INTERACTIVE SVG CHARTS --- */
  function DoughnutChart({ data, title, centerLabel, centerValue }) {
    const [hovered, setHovered] = useState(null);
    const total = data.reduce((s, d) => s + Number(d.value || 0), 0);
    const radius = 72;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    return html`
      <div className="surface-card">
        <h4 className="serif" style=${{ margin: '0 0 14px', fontSize: '20px', color: 'var(--sage-deep)' }}>${title}</h4>
        <div style=${{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px', justifyContent: 'center' }}>
          <div style=${{ position: 'relative', width: '190px', height: '190px' }}>
            <svg viewBox="0 0 200 200" style=${{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
              ${total === 0 ? html`
                <circle cx="100" cy="100" r=${radius} fill="none" stroke="#efe8dc" stroke-width="26" />
              ` : data.map((item, idx) => {
                const val = Number(item.value || 0);
                const frac = val / total;
                const dash = frac * circumference;
                const currOffset = offset;
                offset += dash;
                return html`
                  <circle
                    key=${idx}
                    cx="100"
                    cy="100"
                    r=${radius}
                    fill="none"
                    stroke=${item.color}
                    stroke-width=${hovered === idx ? '30' : '25'}
                    stroke-dasharray=${`${dash} ${circumference - dash}`}
                    stroke-dashoffset=${-currOffset}
                    style=${{ transition: 'stroke-width 0.15s ease', cursor: 'pointer' }}
                    onMouseEnter=${() => setHovered(idx)}
                    onMouseLeave=${() => setHovered(null)}
                  />
                `;
              })}
            </svg>
            <div style=${{
              position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', textAlign: 'center', pointerEvents: 'none', padding: '18px'
            }}>
              <span style=${{ fontSize: '11px', color: 'var(--muted)', fontWeight: 600 }}>
                ${hovered !== null && data[hovered] ? data[hovered].label : centerLabel}
              </span>
              <strong style=${{ fontSize: '15px', color: 'var(--sage-deep)', marginTop: '2px' }}>
                ${hovered !== null && data[hovered] ? data[hovered].displayValue : centerValue}
              </strong>
            </div>
          </div>

          <div style=${{ flex: '1 1 180px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            ${data.map((item, idx) => html`
              <div
                key=${idx}
                onMouseEnter=${() => setHovered(idx)}
                onMouseLeave=${() => setHovered(null)}
                style=${{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px',
                  padding: '6px 10px', borderRadius: '8px',
                  background: hovered === idx ? 'var(--beige)' : 'transparent',
                  fontSize: '13px', cursor: 'pointer'
                }}
              >
                <span style=${{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style=${{ width: '10px', height: '10px', borderRadius: '50%', background: item.color, flexShrink: 0 }} />
                  <span>${item.label}</span>
                </span>
                <strong style=${{ color: 'var(--sage-deep)', whiteSpace: 'nowrap' }}>${item.displayValue}</strong>
              </div>
            `)}
          </div>
        </div>
      </div>
    `;
  }

  function BarComparisonChart({ items, title, primaryLabel, secondaryLabel }) {
    const maxVal = Math.max(1, ...items.flatMap((i) => [Number(i.primary || 0), Number(i.secondary || 0)]));
    return html`
      <div className="surface-card">
        <div style=${{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
          <h4 className="serif" style=${{ margin: 0, fontSize: '20px', color: 'var(--sage-deep)' }}>${title}</h4>
          <div style=${{ display: 'flex', gap: '14px', fontSize: '12px' }}>
            <span style=${{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style=${{ width: '10px', height: '10px', background: '#4A6355', borderRadius: '2px' }} /> ${primaryLabel}
            </span>
            <span style=${{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style=${{ width: '10px', height: '10px', background: '#D7A9A9', borderRadius: '2px' }} /> ${secondaryLabel}
            </span>
          </div>
        </div>
        <div style=${{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          ${items.map((item, idx) => {
            const w1 = Math.round((Number(item.primary || 0) / maxVal) * 100);
            const w2 = Math.round((Number(item.secondary || 0) / maxVal) * 100);
            return html`
              <div key=${idx}>
                <div style=${{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '4px' }}>
                  <strong>${item.label}</strong>
                  <span style=${{ color: 'var(--muted)' }}>
                    ${formatVND(item.primary)} / ${formatVND(item.secondary)}
                  </span>
                </div>
                <div style=${{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style=${{ background: '#f0ebe2', borderRadius: '6px', height: '10px', overflow: 'hidden' }}>
                    <div style=${{ width: w1 + '%', height: '100%', background: '#4A6355', borderRadius: '6px' }} />
                  </div>
                  <div style=${{ background: '#f0ebe2', borderRadius: '6px', height: '10px', overflow: 'hidden' }}>
                    <div style=${{ width: w2 + '%', height: '100%', background: '#D7A9A9', borderRadius: '6px' }} />
                  </div>
                </div>
              </div>
            `;
          })}
        </div>
      </div>
    `;
  }

  function HorizontalBarChart({ items, title, barColor = '#BFA16A' }) {
    const maxVal = Math.max(1, ...items.map((i) => Number(i.value || 0)));
    return html`
      <div className="surface-card">
        <h4 className="serif" style=${{ margin: '0 0 16px', fontSize: '20px', color: 'var(--sage-deep)' }}>${title}</h4>
        <div style=${{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          ${items.map((item, idx) => {
            const pct = Math.round((Number(item.value || 0) / maxVal) * 100);
            return html`
              <div key=${idx}>
                <div style=${{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
                  <span>${item.label}</span>
                  <strong style=${{ color: 'var(--sage-deep)' }}>${item.displayValue || formatVND(item.value)}</strong>
                </div>
                <div style=${{ background: '#f0ebe2', borderRadius: '999px', height: '12px', overflow: 'hidden' }}>
                  <div style=${{ width: pct + '%', height: '100%', background: item.color || barColor, borderRadius: '999px' }} />
                </div>
              </div>
            `;
          })}
        </div>
      </div>
    `;
  }

  function BreakEvenChart({ monthlyFixed, avgGrossProfit, breakEvenNote }) {
    const maxOrders = 40;
    const width = 540;
    const height = 220;
    const padL = 56;
    const padR = 20;
    const padT = 20;
    const padB = 34;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const maxProfit = Math.max(monthlyFixed * 1.4, avgGrossProfit * maxOrders);

    const xFor = (orders) => padL + (orders / maxOrders) * plotW;
    const yFor = (val) => padT + plotH - (val / maxProfit) * plotH;

    const beOrders = avgGrossProfit > 0 ? (monthlyFixed / avgGrossProfit) : 23;
    const beX1 = xFor(22);
    const beX2 = xFor(25);

    return html`
      <div className="surface-card">
        <div style=${{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
          <h4 className="serif" style=${{ margin: 0, fontSize: '20px', color: 'var(--sage-deep)' }}>
            Biểu đồ Điểm Hòa Vốn (Tháng)
          </h4>
          <span className="pill-badge gold">Hòa vốn: ${breakEvenNote}</span>
        </div>
        <p style=${{ fontSize: '12.5px', color: 'var(--muted)', margin: '0 0 12px' }}>
          So sánh Lãi gộp tích lũy theo số đơn/tháng (trung bình ~${formatVND(avgGrossProfit)}/đơn) với Chi phí cố định (${formatVND(monthlyFixed)}/tháng).
        </p>
        <div style=${{ width: '100%', overflowX: 'auto' }}>
          <svg viewBox=${`0 0 ${width} ${height}`} style=${{ width: '100%', minWidth: '420px', height: 'auto' }}>
            <rect x=${beX1} y=${padT} width=${beX2 - beX1} height=${plotH} fill="#F5EDD9" opacity="0.85" />
            <line x1=${padL} y1=${padT + plotH} x2=${width - padR} y2=${padT + plotH} stroke="#cfc4b2" stroke-width="1.2" />
            <line x1=${padL} y1=${padT} x2=${padL} y2=${padT + plotH} stroke="#cfc4b2" stroke-width="1.2" />

            <!-- Fixed cost horizontal line -->
            <line x1=${padL} y1=${yFor(monthlyFixed)} x2=${width - padR} y2=${yFor(monthlyFixed)} stroke="#B5777A" stroke-width="2" stroke-dasharray="6 4" />
            <text x=${padL + 6} y=${yFor(monthlyFixed) - 6} font-size="10.5" fill="#9a5256" font-weight="700">
              Chi phí cố định: ${formatVND(monthlyFixed)}
            </text>

            <!-- Cumulative gross profit line -->
            <line x1=${xFor(0)} y1=${yFor(0)} x2=${xFor(maxOrders)} y2=${yFor(avgGrossProfit * maxOrders)} stroke="#4A6355" stroke-width="2.6" />

            <!-- Break-even point marker -->
            <circle cx=${xFor(Math.min(maxOrders, beOrders))} cy=${yFor(monthlyFixed)} r="5.5" fill="#BFA16A" stroke="#243B2F" stroke-width="1.5" />
            <text x=${xFor(23.5)} y=${padT + 14} text-anchor="middle" font-size="10.5" fill="#705525" font-weight="700">
              Vùng hòa vốn (22–25 đơn)
            </text>

            ${[0, 10, 20, 25, 30, 40].map((n) => html`
              <text key=${n} x=${xFor(n)} y=${padT + plotH + 18} text-anchor="middle" font-size="10.5" fill="#626c66">
                ${n} đơn
              </text>
            `)}
          </svg>
        </div>
      </div>
    `;
  }

  window.Yen = {
    html,
    AppContext,
    ZALO_URL,
    PHONE_DISPLAY,
    PALETTES,
    FONTS,
    formatVND,
    apiFetch,
    CardArtwork,
    DoughnutChart,
    BarComparisonChart,
    HorizontalBarChart,
    BreakEvenChart
  };
})();
