import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('shows current experience, projects and résumé', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /technical support.*systems that work/i })).toBeInTheDocument();
  expect(screen.getByText('Family Day Home')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Active Directory home lab' })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /download résumé/i }).length).toBeGreaterThan(0);
});
test('project filters and disclosure work', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', {name:'IT & systems'}));
  expect(screen.getByRole('heading',{name:'Active Directory home lab'})).toBeInTheDocument();
  expect(screen.queryByRole('heading',{name:'Daycare management system'})).not.toBeInTheDocument();
  const details = screen.getByRole('button',{name:/project details/i});
  fireEvent.click(details);
  expect(screen.getByText('My contributions')).toBeVisible();
  fireEvent.click(screen.getByRole('button',{name:/hide details/i}));
  expect(screen.getByText('My contributions')).not.toBeVisible();
});
test('review switcher selects four complete designs',()=>{
  window.__PORTFOLIO_REVIEW__=true;
  window.scrollTo=jest.fn();
  render(<App />);
  for (const name of ['Editorial','Operations','Casebook','Signal · Recommended']) {
    const b = screen.getByRole('button',{name,exact:true});
    fireEvent.click(b);
    expect(b).toHaveAttribute('aria-pressed','true');
    expect(screen.getAllByRole('heading',{name:'Active Directory home lab'}).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading',{name:'Let’s work together.'})).toBeInTheDocument();
  }
  delete window.__PORTFOLIO_REVIEW__;
});
