import React from 'react'

export default function LoginPage() {


    return (
        <div className="w-full bg-neutral-primary-soft rounded-base shadow border border-default md:mt-0 sm:max-w-md p-5 md:p-8">
            <form action="#">
                <h5 className="text-xl font-medium text-heading mb-6">Login to your account</h5>
                <div className="mb-4">
                    <label className="block mb-2.5 text-sm font-medium text-heading">Your email</label>
                    <input type="email" id="email" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="example@company.com" required />
                </div>
                <div className="mb-4">
                    <label className="block mb-2.5 text-sm font-medium text-heading">Your password</label>
                    <input type="password" id="password" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="•••••••••" required />
                </div>
                <div className="flex items-center justify-between my-6">
                    <div className="flex items-center">
                        <input id="checkbox-remember" type="checkbox" value="" className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-4 focus:ring-brand-medium" />
                        <label className="ms-2 text-sm text-heading font-medium select-none">Remember me</label>
                    </div>
                    <a href="#" className="text-sm font-medium hover:underline text-fg-brand">Forgot password</a>
                </div>
                <button type="submit" className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full mb-3">Login</button>
                <div className="text-sm font-medium text-body">t have an account? <a href="#" className="text-fg-brand hover:underline">Sign up here</a></div>
            </form>
        </div>
    )
}
