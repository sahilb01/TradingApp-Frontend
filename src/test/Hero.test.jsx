// import {render,screen} from '@testing-library/react';
// import '@testing-library/jest-dom';
// import Hero from '../landing_page/home/Hero';

// //Test Suite

// describe('Hero Component',()=>{
//     test('renders hero image',()=>{
//         render(<Hero/>);
//         const heroImage=screen.getByAltText('Hero Image');
//         expect(heroImage).toBeInTheDocument();
//         expect(heroImage).toHaveAttribute('src','media/images/homeHero.png')
//     })
// })
import { render, screen } from '@testing-library/react'
import Hero from '../landing_page/home/Hero'
import { MemoryRouter } from "react-router-dom";

describe('Hero Component', () => {
  test('renders hero image', () => {
    render(<MemoryRouter>
        <Hero />
      </MemoryRouter>)

    const heroImage = screen.getByAltText('Hero Image')

    expect(heroImage).toBeInTheDocument()
    expect(heroImage).toHaveAttribute('src', 'media/images/homeHero.png')
  })
  test('renders signup button', () => {
    render(<MemoryRouter>
        <Hero />
      </MemoryRouter>)

    const signupButton = screen.getByRole('button',{name:/signup now/i})

    expect(signupButton).toBeInTheDocument()
    expect(signupButton).toHaveClass('btn-primary')
  });

  test("navigates to signup page when button clicked", async () => {

    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </MemoryRouter>
    );

    const button = screen.getByRole("button", { name: /signup now/i });

    await userEvent.click(button);

    const signupPage = screen.getByText(/signup/i);

    expect(signupPage).toBeInTheDocument();
  });
})