'use client';

import React, { useEffect, useState } from 'react';
import { Calculator, Delete, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import {
  CalculatorMode,
  computeOneVarStats,
  evaluateScientificExpression,
  formatCalcNumber,
  OneVarStatsResult,
} from '@/lib/statCalculatorEngine';

interface CasioStatCalculatorProps {
  open: boolean;
  initialMode: CalculatorMode;
  onClose: () => void;
}

interface RowInput {
  id: number;
  x: string;
  freq: string;
}

export default function CasioStatCalculator({
  open,
  initialMode,
  onClose,
}: CasioStatCalculatorProps) {
  const [mode, setMode] = useState<CalculatorMode>(initialMode);

  // COMP mode state
  const [expr, setExpr] = useState('');
  const [displayResult, setDisplayResult] = useState('0');
  const [lastAns, setLastAns] = useState(0);
  const [calcError, setCalcError] = useState<string | null>(null);

  // STAT (1-Var) mode state — luôn để trống mặc định để học sinh tự nhập
  const [useFreq, setUseFreq] = useState(false);
  const [rows, setRows] = useState<RowInput[]>([
    { id: 1, x: '', freq: '1' },
    { id: 2, x: '', freq: '1' },
    { id: 3, x: '', freq: '1' },
  ]);
  const [quickInput, setQuickInput] = useState('');
  const [showQuickInput, setShowQuickInput] = useState(false);
  const [statResult, setStatResult] = useState<OneVarStatsResult | null>(null);
  const [statError, setStatError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
    }
  }, [open, initialMode]);

  if (!open) return null;

  // --- COMP handlers ---
  const appendToken = (token: string) => {
    setCalcError(null);
    setExpr((prev) => prev + token);
  };

  const handleCompBackspace = () => {
    setCalcError(null);
    setExpr((prev) => {
      if (prev.endsWith('Ans')) return prev.slice(0, -3);
      return prev.slice(0, -1);
    });
  };

  const handleCompClear = () => {
    setExpr('');
    setDisplayResult('0');
    setCalcError(null);
  };

  const handleCompEval = () => {
    if (!expr.trim()) return;
    try {
      const val = evaluateScientificExpression(expr, lastAns);
      setLastAns(val);
      setDisplayResult(formatCalcNumber(val, 8));
      setCalcError(null);
    } catch (e: any) {
      setCalcError(e?.message || 'Syntax ERROR');
    }
  };

  // --- STAT handlers ---
  const handleRowChange = (id: number, field: 'x' | 'freq', value: string) => {
    setStatError(null);
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
    );
  };

  const handleAddRow = () => {
    setRows((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), x: '', freq: '1' },
    ]);
  };

  const handleRemoveRow = (id: number) => {
    setRows((prev) => (prev.length <= 1 ? prev : prev.filter((r) => r.id !== id)));
  };

  const handleClearStat = () => {
    setRows([
      { id: Date.now(), x: '', freq: '1' },
      { id: Date.now() + 1, x: '', freq: '1' },
      { id: Date.now() + 2, x: '', freq: '1' },
    ]);
    setQuickInput('');
    setStatResult(null);
    setStatError(null);
  };

  const handleApplyQuickInput = () => {
    const tokens = quickInput
      .split(/[\s,;]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (tokens.length === 0) return;
    const parsedRows: RowInput[] = tokens.map((tok, i) => ({
      id: Date.now() + i,
      x: tok.replace(',', '.'),
      freq: '1',
    }));
    setRows(parsedRows);
    setUseFreq(false);
    setShowQuickInput(false);
    setStatResult(null);
    setStatError(null);
  };

  const handleComputeStat = () => {
    const parsed = rows
      .filter((r) => r.x.trim() !== '')
      .map((r) => ({
        x: Number(r.x.replace(',', '.')),
        freq: useFreq ? Number((r.freq || '1').replace(',', '.')) : 1,
      }));

    if (parsed.length === 0) {
      setStatError('Vui lòng nhập ít nhất 1 giá trị x.');
      setStatResult(null);
      return;
    }

    if (parsed.some((r) => !Number.isFinite(r.x) || !Number.isFinite(r.freq) || r.freq <= 0)) {
      setStatError('Dữ liệu không hợp lệ (x là số, FREQ > 0).');
      setStatResult(null);
      return;
    }

    const res = computeOneVarStats(parsed);
    if (!res) {
      setStatError('Không thể tính toán với dữ liệu này.');
      setStatResult(null);
      return;
    }

    setStatError(null);
    setStatResult(res);
  };

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 md:inset-x-auto md:right-5 md:bottom-5 md:w-[390px]"
      role="dialog"
      aria-label="Máy tính ảo Casio"
    >
      <div className="bg-[#1e242b] text-slate-100 rounded-t-2xl md:rounded-2xl shadow-2xl border border-slate-700/80 overflow-hidden max-h-[74vh] flex flex-col">
        {/* Top Casio Header Bar */}
        <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#151a20] border-b border-slate-700/70 shrink-0">
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-extrabold tracking-wider text-slate-100">
              CASIO <span className="text-emerald-400 font-mono">fx-580 STAT</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="inline-flex rounded-lg bg-slate-800 p-0.5 border border-slate-700">
              <button
                type="button"
                onClick={() => setMode('STAT')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors ${
                  mode === 'STAT'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                STAT 1-Var
              </button>
              <button
                type="button"
                onClick={() => setMode('COMP')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors ${
                  mode === 'COMP'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                COMP
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Đóng máy tính"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-3 overflow-y-auto flex-1 space-y-2.5">
          {mode === 'COMP' ? (
            <>
              {/* Casio LCD Screen */}
              <div className="bg-[#d7e4dc] text-[#111827] rounded-xl p-3 border-2 border-[#94a89c] shadow-inner font-mono">
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-600 mb-1">
                  <span>COMP • MATH</span>
                  <span>Ans = {formatCalcNumber(lastAns, 6)}</span>
                </div>
                <div className="text-sm text-slate-800 min-h-[22px] break-all">
                  {expr || ' '}
                </div>
                <div className="text-right text-2xl font-bold tracking-tight mt-1 text-slate-950 overflow-x-auto">
                  {calcError ? (
                    <span className="text-rose-700 text-base">{calcError}</span>
                  ) : (
                    displayResult
                  )}
                </div>
              </div>

              {/* Scientific Function Row */}
              <div className="grid grid-cols-5 gap-1.5">
                {[
                  { label: 'nCr', token: 'C' },
                  { label: 'nPr', token: 'P' },
                  { label: 'n!', token: '!' },
                  { label: '√', token: '√(' },
                  { label: 'x²', token: '^2' },
                  { label: 'xʸ', token: '^' },
                  { label: '(', token: '(' },
                  { label: ')', token: ')' },
                  { label: 'Ans', token: 'Ans' },
                  { label: '%', token: '/100' },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={() => appendToken(btn.token)}
                    className="h-10 rounded-lg bg-[#2d3642] hover:bg-[#3a4554] active:scale-95 text-xs font-bold text-slate-100 border border-slate-600/60 transition"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>

              {/* Main Numpad */}
              <div className="grid grid-cols-5 gap-1.5">
                {[
                  { label: '7', type: 'num' },
                  { label: '8', type: 'num' },
                  { label: '9', type: 'num' },
                  { label: 'DEL', type: 'del' },
                  { label: 'AC', type: 'ac' },
                  { label: '4', type: 'num' },
                  { label: '5', type: 'num' },
                  { label: '6', type: 'num' },
                  { label: '×', type: 'op' },
                  { label: '÷', type: 'op' },
                  { label: '1', type: 'num' },
                  { label: '2', type: 'num' },
                  { label: '3', type: 'num' },
                  { label: '+', type: 'op' },
                  { label: '−', type: 'op', token: '-' },
                  { label: '0', type: 'num' },
                  { label: '.', type: 'num' },
                  { label: '00', type: 'num' },
                  { label: '=', type: 'eq', span: 2 },
                ].map((btn) => {
                  const isDel = btn.type === 'del';
                  const isAc = btn.type === 'ac';
                  const isEq = btn.type === 'eq';
                  const isOp = btn.type === 'op';

                  return (
                    <button
                      key={btn.label}
                      type="button"
                      onClick={() => {
                        if (isDel) handleCompBackspace();
                        else if (isAc) handleCompClear();
                        else if (isEq) handleCompEval();
                        else appendToken(btn.token || btn.label);
                      }}
                      className={`${btn.span === 2 ? 'col-span-2' : ''} h-11 rounded-lg font-bold text-sm active:scale-95 transition flex items-center justify-center ${
                        isAc
                          ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                          : isDel
                            ? 'bg-orange-500 hover:bg-orange-400 text-slate-950'
                            : isEq
                              ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-base'
                              : isOp
                                ? 'bg-[#364150] hover:bg-[#465366] text-sky-300 border border-slate-600/60'
                                : 'bg-[#f1f5f9] hover:bg-white text-slate-900'
                      }`}
                    >
                      {isDel ? <Delete className="w-4 h-4" /> : btn.label}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              {/* STAT 1-Var Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setUseFreq((v) => !v)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${
                      useFreq
                        ? 'bg-emerald-500/20 border-emerald-400/70 text-emerald-300'
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    Cột FREQ: {useFreq ? 'BẬT' : 'TẮT'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowQuickInput((v) => !v)}
                    className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-slate-800 border border-slate-700 text-sky-300 hover:bg-slate-700"
                  >
                    Nhập nhanh dãy số
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleClearStat}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-slate-800 border border-slate-700 text-amber-300 hover:bg-slate-700"
                >
                  <RotateCcw className="w-3 h-3" /> AC
                </button>
              </div>

              {/* Quick Paste Box */}
              {showQuickInput && (
                <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-2.5 space-y-2">
                  <div className="text-[11px] text-slate-300">
                    Nhập các giá trị <span className="font-mono font-bold text-white">x</span> cách nhau bằng dấu cách hoặc dấu phẩy (VD: <span className="font-mono">12 15 18 20</span>):
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={quickInput}
                      onChange={(e) => setQuickInput(e.target.value)}
                      placeholder="VD: 10, 12, 14, 16"
                      className="flex-1 bg-slate-900 border border-slate-600 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-400"
                    />
                    <button
                      type="button"
                      onClick={handleApplyQuickInput}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold"
                    >
                      Nạp
                    </button>
                  </div>
                </div>
              )}

              {/* Casio STAT Table */}
              <div className="bg-[#d7e4dc] text-slate-900 rounded-xl border-2 border-[#94a89c] overflow-hidden">
                <div
                  className={`grid ${
                    useFreq ? 'grid-cols-[36px_1fr_76px_32px]' : 'grid-cols-[36px_1fr_32px]'
                  } bg-[#b8ccc0] text-[11px] font-extrabold text-slate-800 border-b border-[#94a89c] px-2 py-1.5`}
                >
                  <span>#</span>
                  <span>x</span>
                  {useFreq && <span>FREQ</span>}
                  <span></span>
                </div>

                <div className="max-h-[155px] overflow-y-auto divide-y divide-[#b8ccc0]/80">
                  {rows.map((row, idx) => (
                    <div
                      key={row.id}
                      className={`grid ${
                        useFreq ? 'grid-cols-[36px_1fr_76px_32px]' : 'grid-cols-[36px_1fr_32px]'
                      } items-center px-2 py-1 gap-1.5`}
                    >
                      <span className="text-[11px] font-mono font-bold text-slate-600">
                        {idx + 1}
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={row.x}
                        onChange={(e) => handleRowChange(row.id, 'x', e.target.value)}
                        placeholder="Nhập x..."
                        className="w-full bg-white/80 border border-[#94a89c] rounded px-2 py-1 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:bg-white focus:border-emerald-600"
                      />
                      {useFreq && (
                        <input
                          type="text"
                          inputMode="decimal"
                          value={row.freq}
                          onChange={(e) => handleRowChange(row.id, 'freq', e.target.value)}
                          placeholder="1"
                          className="w-full bg-white/80 border border-[#94a89c] rounded px-2 py-1 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:bg-white focus:border-emerald-600"
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => handleRemoveRow(row.id)}
                        className="p-1 text-slate-500 hover:text-rose-700"
                        aria-label="Xóa dòng"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add Row & Calculate Buttons */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleAddRow}
                  className="flex-1 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-100 inline-flex items-center justify-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Thêm dòng
                </button>
                <button
                  type="button"
                  onClick={handleComputeStat}
                  className="flex-[1.5] h-10 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-xs font-extrabold text-slate-950 transition"
                >
                  = Tính 1-Var (x̄, s², s)
                </button>
              </div>

              {statError && (
                <div className="text-xs font-semibold text-rose-300 bg-rose-950/60 border border-rose-800 rounded-lg px-2.5 py-1.5">
                  {statError}
                </div>
              )}

              {/* Casio 1-Var Result LCD */}
              {statResult && (
                <div className="bg-[#d7e4dc] text-slate-900 rounded-xl p-2.5 border-2 border-[#94a89c] font-mono text-xs space-y-1">
                  <div className="text-[10px] font-extrabold text-slate-600 uppercase tracking-wider mb-1">
                    1-Variable Results (n = {formatCalcNumber(statResult.n, 4)})
                  </div>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                    <div className="flex justify-between border-b border-[#b8ccc0] pb-0.5">
                      <span className="font-bold text-emerald-900">x̄ (TB):</span>
                      <span className="font-extrabold">{formatCalcNumber(statResult.mean, 4)}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#b8ccc0] pb-0.5">
                      <span className="font-bold text-slate-700">Σx:</span>
                      <span>{formatCalcNumber(statResult.sumX, 4)}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#b8ccc0] pb-0.5">
                      <span className="font-bold text-emerald-900">s² (mẫu):</span>
                      <span className="font-extrabold">{formatCalcNumber(statResult.sampleVariance, 4)}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#b8ccc0] pb-0.5">
                      <span className="font-bold text-emerald-900">s (ĐLC mẫu):</span>
                      <span className="font-extrabold">{formatCalcNumber(statResult.sampleStdDev, 4)}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#b8ccc0] pb-0.5">
                      <span className="font-bold text-slate-700">σ² (QT):</span>
                      <span>{formatCalcNumber(statResult.popVariance, 4)}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#b8ccc0] pb-0.5">
                      <span className="font-bold text-slate-700">σx (QT):</span>
                      <span>{formatCalcNumber(statResult.popStdDev, 4)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold text-slate-700">Med:</span>
                      <span>{formatCalcNumber(statResult.median, 4)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold text-slate-700">Σx²:</span>
                      <span>{formatCalcNumber(statResult.sumX2, 4)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold text-slate-700">Q1 / Q3:</span>
                      <span>
                        {formatCalcNumber(statResult.q1, 2)} / {formatCalcNumber(statResult.q3, 2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold text-slate-700">Min/Max:</span>
                      <span>
                        {formatCalcNumber(statResult.min, 2)} / {formatCalcNumber(statResult.max, 2)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
