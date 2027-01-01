import { test, expect } from "vitest";
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('actual app renders honest offline claim-review flow',()=>{
  render(<App/>);
  expect(screen.getByRole('heading',{name:/Claim Review/})).toBeInTheDocument();
  expect(screen.getByRole('button',{name:'Review claim'})).toBeDisabled();
  fireEvent.change(screen.getByLabelText('Claim or forwarded message'), { target:{value:'URGENT!!! Share now: fictional notice.'} });
  fireEvent.click(screen.getByRole('button',{name:'Review claim'}));
  expect(screen.getByRole('heading',{name:'Unverified'})).toBeInTheDocument();
  expect(screen.getByText('Pressure to copy or forward')).toBeInTheDocument();
  expect(screen.getByText(/No factual verdict, confidence score/)).toBeInTheDocument();
  expect(screen.getByText(/No source link supplied/)).toBeInTheDocument();
});

test('source syntax check does not verify and editing invalidates stale review',()=>{
  render(<App/>);
  fireEvent.click(screen.getByRole('button',{name:'Link supplied'}));
  expect(screen.getByText(/fictional practice example/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'Review claim'}));
  expect(screen.getByText('example.invalid')).toBeInTheDocument();
  expect(screen.getByText(/Hostname parsed only; not verified/)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Original source URL (optional)'),{target:{value:'javascript:alert(1)'}});
  expect(screen.queryByRole('heading',{name:'Unverified'})).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'Review claim'}));
  expect(screen.getByText(/Source link format not accepted/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'Clear'}));
  expect(screen.getByLabelText('Claim or forwarded message')).toHaveValue('');
  expect(screen.queryByRole('heading',{name:'Unverified'})).not.toBeInTheDocument();
});

test('neutral language and no source never turns into a real/fake result',()=>{
  render(<App/>);
  fireEvent.click(screen.getByRole('button',{name:'Neutral announcement'}));
  fireEvent.click(screen.getByRole('button',{name:'Review claim'}));
  expect(screen.getByText(/No configured cues matched/)).toBeInTheDocument();
  expect(screen.getByRole('heading',{name:'Unverified'})).toBeInTheDocument();
});
