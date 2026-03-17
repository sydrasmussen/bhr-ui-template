import { useState } from 'react';
import { FormDropdown, Icon, TextInput } from '../../components';
import {
  accountInfo,
  accountSubTabs,
  addOns,
  companyOwnership,
  dataCenter,
  fileStorage,
  jobPostings,
  settingsNavItems,
  subscription,
  upgrades,
} from '../../data/settingsData';

const businessStructureOptions = [
  { value: 'llc', label: 'LLC' },
  { value: 'corporation', label: 'Corporation' },
  { value: 'sole-proprietorship', label: 'Sole Proprietorship' },
];

const companyFitOptions = [
  { value: 'none', label: 'None of these fit my company' },
  { value: 'public', label: 'Publicly traded company' },
  { value: 'nonprofit', label: 'Nonprofit organization' },
];

const fullNameOptions = [
  { value: 'Sydney Rasmussen', label: 'Sydney Rasmussen' },
];

const stateOptions = [
  { value: 'UT', label: 'UT' },
  { value: 'CA', label: 'CA' },
  { value: 'NY', label: 'NY' },
];

const countryOptions = [
  { value: 'United States', label: 'United States' },
  { value: 'Canada', label: 'Canada' },
];

function AccountInfoContent() {
  return (
    <>
      <h3
        className="text-[22px] font-semibold text-[var(--color-primary-strong)] mb-4"
        style={{ fontFamily: 'Fields, system-ui, sans-serif', lineHeight: '30px' }}
      >
        Account Info
      </h3>

      <div className="mb-8">
        <h4
          className="text-[28px] font-bold text-[var(--text-neutral-x-strong)] mb-3"
          style={{ fontFamily: 'Fields, system-ui, sans-serif', lineHeight: '36px' }}
        >
          {accountInfo.companyName}
        </h4>
        <div className="flex items-start justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-[15px] text-[var(--text-neutral-medium)]">
              <Icon name="building" size={16} className="text-[var(--icon-neutral-medium)]" />
              {accountInfo.accountNumber}
            </div>
            <div className="flex items-center gap-2 text-[15px] text-[var(--text-neutral-medium)]">
              <Icon name="link" size={16} className="text-[var(--icon-neutral-medium)]" />
              {accountInfo.url}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <img
              src={accountInfo.owner.avatar}
              alt={accountInfo.owner.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <p className="text-[16px] font-semibold text-[var(--text-neutral-x-strong)]">
                {accountInfo.owner.name}
              </p>
              <p className="text-[14px] text-[var(--text-neutral-medium)]">
                {accountInfo.owner.role}
              </p>
            </div>
            <Icon name="caret-down" size={12} className="text-[var(--icon-neutral-medium)]" />
          </div>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h4
            className="text-[18px] font-semibold text-[var(--color-primary-strong)]"
            style={{ lineHeight: '26px' }}
          >
            My Subscription
          </h4>
          <button className="px-6 py-2 text-[15px] font-semibold text-[var(--color-primary-strong)] border-2 border-[var(--color-primary-strong)] rounded-[var(--radius-full)] hover:bg-[var(--color-primary-weak)] transition-colors">
            Manage Subscription
          </button>
        </div>

        <div className="bg-[var(--surface-neutral-white)] border border-[var(--border-neutral-x-weak)] rounded-[var(--radius-medium)] px-6 py-5 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[var(--surface-neutral-xx-weak)] rounded-[var(--radius-small)] flex items-center justify-center">
                <Icon name="shield" size={24} className="text-[var(--color-primary-strong)]" />
              </div>
              <div>
                <h5 className="text-[18px] font-bold text-[var(--text-neutral-x-strong)]">
                  {subscription.plan}
                </h5>
                <p className="text-[15px] text-[var(--text-neutral-medium)]">
                  {subscription.packageType}
                </p>
              </div>
            </div>
            <p className="text-[16px] text-[var(--text-neutral-medium)]">
              {subscription.employees} Employees
            </p>
          </div>
        </div>

        <div className="bg-[var(--surface-neutral-white)] border border-[var(--border-neutral-x-weak)] rounded-[var(--radius-medium)] px-6 py-5 mb-6">
          <h5 className="text-[16px] font-medium text-[var(--color-primary-strong)] mb-4">
            Add-Ons
          </h5>
          <div className="space-y-4">
            {addOns.map((addOn) => (
              <div key={addOn.id} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[var(--surface-neutral-xx-weak)] rounded-[var(--radius-small)] flex items-center justify-center">
                    <Icon name={addOn.icon} size={24} className="text-[var(--color-primary-strong)]" />
                  </div>
                  <span className="text-[17px] font-medium text-[var(--text-neutral-x-strong)]">
                    {addOn.title}
                  </span>
                </div>
                {addOn.employees && (
                  <span className="text-[16px] text-[var(--text-neutral-medium)]">
                    {addOn.employees}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[var(--surface-neutral-white)] border border-[var(--border-neutral-x-weak)] rounded-[var(--radius-medium)] px-6 py-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[var(--surface-neutral-xx-weak)] rounded-[var(--radius-small)] flex items-center justify-center">
                  <Icon name="id-badge" size={24} className="text-[var(--color-primary-strong)]" />
                </div>
                <span className="text-[17px] font-medium text-[var(--text-neutral-x-strong)]">
                  Job Postings
                </span>
              </div>
              <p className="text-[16px] text-[var(--text-neutral-medium)]">
                {jobPostings.current} of {jobPostings.max}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[var(--surface-neutral-xx-weak)] rounded-[var(--radius-small)] flex items-center justify-center">
                  <Icon name="file" size={24} className="text-[var(--color-primary-strong)]" />
                </div>
                <span className="text-[17px] font-medium text-[var(--text-neutral-x-strong)]">
                  File Storage
                </span>
              </div>
              <p className="text-[16px] text-[var(--text-neutral-medium)]">
                {fileStorage.used} {fileStorage.unit} of {fileStorage.total} {fileStorage.unit}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h4
          className="text-[18px] font-semibold text-[var(--color-primary-strong)] mb-4"
          style={{ lineHeight: '26px' }}
        >
          Available Upgrades
        </h4>
        <div className="space-y-4">
          {upgrades.map((upgrade) => (
            <div
              key={upgrade.id}
              className="flex items-center justify-between bg-[var(--surface-neutral-white)] border border-[var(--border-neutral-x-weak)] rounded-[var(--radius-medium)] px-6 py-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[var(--surface-neutral-xx-weak)] rounded-[var(--radius-small)] flex items-center justify-center">
                  <Icon name={upgrade.icon} size={28} className="text-[var(--color-primary-strong)]" />
                </div>
                <div>
                  <h5 className="text-[18px] font-bold text-[var(--text-neutral-x-strong)]">
                    {upgrade.title}
                  </h5>
                  <p className="text-[15px] text-[var(--text-neutral-medium)]">
                    {upgrade.subtitle}
                  </p>
                </div>
              </div>
              <button className="text-[16px] font-medium text-[var(--color-primary-strong)] hover:underline">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <div className="bg-[var(--surface-neutral-xx-weak)] rounded-[var(--radius-small)] p-6">
          <h4
            className="text-[18px] font-bold text-[var(--text-neutral-x-strong)] mb-2"
            style={{ fontFamily: 'Fields, system-ui, sans-serif', lineHeight: '26px' }}
          >
            Supercharge Your Workflow
          </h4>
          <p className="text-[14px] text-[var(--text-neutral-medium)] mb-4">
            Explore our growing library of integrations to help you work smarter and faster.
          </p>
          <button className="px-4 py-2 text-[14px] font-semibold text-[var(--text-neutral-x-strong)] bg-[var(--surface-neutral-white)] border border-[var(--border-neutral-medium)] rounded-[var(--radius-small)] hover:bg-[var(--surface-neutral-x-weak)] transition-colors">
            Explore Apps
          </button>
        </div>
      </div>

      <div>
        <h4
          className="text-[18px] font-semibold text-[var(--color-primary-strong)] mb-3"
          style={{ lineHeight: '26px' }}
        >
          Data
        </h4>
        <p className="text-[14px] text-[var(--text-neutral-medium)] mb-1">
          Data Center Location
        </p>
        <div className="flex items-center gap-2">
          <Icon name="location-dot" size={14} className="text-[var(--color-primary-strong)]" />
          <span className="text-[15px] font-medium text-[var(--text-neutral-x-strong)]">
            {dataCenter.location}
          </span>
        </div>
      </div>
    </>
  );
}

function CompanyOwnershipContent() {
  return (
    <>
      <h3
        className="mb-6 text-[21px] font-semibold text-[var(--color-primary-strong)]"
        style={{ fontFamily: 'Fields, system-ui, sans-serif', lineHeight: '26px' }}
      >
        Company Ownership
      </h3>

      <p className="mb-6 w-full text-[15px] leading-[22px] text-[var(--text-neutral-strong)]">
        To help us meet compliance requirements, we need accurate company ownership information.
        Don&rsquo;t worry, this stays confidential. Add or review your company ownership details below.
        If you need to change information that&rsquo;s already on file,{' '}
        <a href="/" onClick={(event) => event.preventDefault()} className="text-[#0B4FD1] hover:underline">
          contact us
        </a>{' '}
        and we&rsquo;ll help.
      </p>

      <div className="w-full rounded-[12px] border border-[var(--border-neutral-x-weak)] bg-[var(--surface-neutral-xx-weak)] px-6 py-8">
        <div className="flex flex-col gap-6">
          <FormDropdown
            label="Business Structure*"
            options={businessStructureOptions}
            value={companyOwnership.businessStructure}
            disabled
            className="w-full max-w-[280px]"
          />

          <FormDropdown
            label="Does your company fit any of these?*"
            options={companyFitOptions}
            value={companyOwnership.companyFit}
            disabled
            className="w-full max-w-[280px]"
          />

          <div>
            <p className="mb-3 text-[14px] font-medium leading-[20px] text-[var(--text-neutral-weak)]">
              Who has ownership or control of the company?*
            </p>
            <div className="space-y-3">
              <label className="flex items-center gap-2.5 text-[15px] leading-[22px] text-[#BEB8B2]">
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[var(--border-neutral-x-weak)] bg-[var(--surface-neutral-x-weak)]">
                  <span className="h-[9px] w-[9px] rounded-full bg-transparent" />
                </span>
                <span>At least one person owns 25% or more of the company</span>
              </label>

              <label className="flex items-center gap-2.5 text-[15px] font-semibold leading-[22px] text-[#7C736C]">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#C6C2BF]">
                  <span className="h-2 w-2 rounded-full bg-white" />
                </span>
                <span>No individual owns 25% or more; someone has management control instead</span>
              </label>
            </div>
          </div>

          <div className="w-full rounded-[12px] border border-[var(--border-neutral-medium)] bg-[var(--surface-neutral-white)] px-6 py-6">
            <h4
              className="mb-4 text-[18px] font-semibold text-[var(--color-primary-strong)]"
              style={{ fontFamily: 'Fields, system-ui, sans-serif', lineHeight: '26px' }}
            >
              Manager (CEO or Similar)
            </h4>

            <div className="flex flex-col gap-3">
              <FormDropdown
                label="Full Name*"
                options={fullNameOptions}
                value={companyOwnership.manager.fullName}
                disabled
                className="w-full max-w-[280px]"
              />
              <TextInput
                label="Birth Date*"
                value={companyOwnership.manager.birthDate}
                type="date"
                disabled
                className="w-full max-w-[170px]"
              />
            </div>

            <div className="mb-3 mt-3">
              <p className="mb-2 text-[14px] font-medium leading-[20px] text-[var(--text-neutral-weak)]">
                Citizenship Status*
              </p>
              <div className="inline-flex h-10 rounded-[8px] border border-[var(--border-neutral-medium)] bg-white p-[3px]">
                <button
                  type="button"
                  className="rounded-[6px] bg-[#C6C2BF] px-3 py-[5px] text-[15px] font-semibold leading-[22px] text-white"
                >
                  US Citizen
                </button>
                <button
                  type="button"
                  className="rounded-[6px] px-3 py-[5px] text-[15px] leading-[22px] text-[var(--text-neutral-weak)]"
                >
                  Non US Citizen
                </button>
              </div>
            </div>

            <TextInput
              label="SSN*"
              value={companyOwnership.manager.ssn}
              disabled
              className="w-full max-w-[280px]"
            />

            <div className="mt-4">
              <h5
                className="mb-4 text-[18px] font-semibold text-[var(--color-primary-strong)]"
                style={{ fontFamily: 'Fields, system-ui, sans-serif', lineHeight: '26px' }}
              >
                Residential Address
              </h5>

              <div className="grid grid-cols-1 gap-x-3 gap-y-3">
                <TextInput
                  label="Street 1*"
                  value={companyOwnership.manager.street1}
                  disabled
                  className="w-full max-w-[280px]"
                />
                <TextInput
                  label="Street 2*"
                  value={companyOwnership.manager.street2}
                  disabled
                  className="w-full max-w-[280px]"
                />

                <div className="flex flex-wrap items-end gap-3">
                  <TextInput
                    label="City*"
                    value={companyOwnership.manager.city}
                    disabled
                    className="w-full max-w-[160px] flex-1"
                  />
                  <FormDropdown
                    label="State*"
                    options={stateOptions}
                    value={companyOwnership.manager.state}
                    disabled
                    className="w-full max-w-[109px]"
                  />
                  <TextInput
                    label="Zip*"
                    value={companyOwnership.manager.zip}
                    disabled
                    className="w-full max-w-[160px] flex-1"
                  />
                </div>
                <FormDropdown
                  label="Country*"
                  options={countryOptions}
                  value={companyOwnership.manager.country}
                  disabled
                  className="w-full max-w-[280px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        disabled
        className="mt-8 inline-flex h-10 items-center justify-center rounded-full px-5 text-[15px] font-semibold leading-[22px] text-[var(--text-neutral-weak)]"
        style={{ backgroundColor: '#E4E3E0' }}
      >
        Save
      </button>
    </>
  );
}

function PlaceholderContent({ title }: { title: string }) {
  return (
    <>
      <h3
        className="text-[22px] font-semibold text-[var(--color-primary-strong)] mb-4"
        style={{ fontFamily: 'Fields, system-ui, sans-serif', lineHeight: '30px' }}
      >
        {title}
      </h3>
      <p className="text-[15px] leading-[24px] text-[var(--text-neutral-medium)]">
        This settings section has not been built out in the prototype yet.
      </p>
    </>
  );
}

export function Settings() {
  const [activeNav, setActiveNav] = useState('account');
  const [activeSubTab, setActiveSubTab] = useState('company-ownership');

  const activeNavItem = settingsNavItems.find((item) => item.id === activeNav);
  const activeAccountTab = accountSubTabs.find((tab) => tab.id === activeSubTab);

  const renderMainContent = () => {
    if (activeNav !== 'account') {
      return <PlaceholderContent title={activeNavItem?.label || 'Settings'} />;
    }

    if (activeSubTab === 'account-info') {
      return <AccountInfoContent />;
    }

    if (activeSubTab === 'company-ownership') {
      return <CompanyOwnershipContent />;
    }

    return <PlaceholderContent title={activeAccountTab?.label || 'Account'} />;
  };

  return (
    <div className="min-h-full">
      <h1
        className="px-8 pt-8 pb-6 text-[44px] font-bold text-[var(--color-primary-strong)]"
        style={{ fontFamily: 'Fields, system-ui, sans-serif', lineHeight: '52px' }}
      >
        Settings
      </h1>

      <div className="flex min-h-full">
        <div className="w-[280px] shrink-0 overflow-y-auto pl-8 pr-6 pb-8">
          <nav className="space-y-1">
            {settingsNavItems.map((item) => {
              const isActive = item.id === activeNav;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveNav(item.id)}
                  className={`
                    group flex w-full items-center gap-3 rounded-[var(--radius-small)] px-4 py-3 text-left text-[15px] font-medium transition-colors
                    ${
                      isActive
                        ? 'bg-[var(--color-primary-strong)] text-white'
                        : 'text-[var(--text-neutral-strong)] hover:bg-[var(--surface-neutral-white)] hover:text-[var(--color-primary-strong)]'
                    }
                  `}
                >
                  <Icon
                    name={item.icon}
                    size={18}
                    className={isActive ? 'text-white' : 'text-[var(--icon-neutral-strong)] group-hover:text-[var(--color-primary-strong)]'}
                  />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <main className="flex-1 overflow-y-auto px-10 pt-0 pb-10">
          {activeNav === 'account' ? (
            <div
              className="rounded-[var(--radius-small)] bg-[var(--surface-neutral-white)] px-8 pt-5 pb-8"
              style={{ boxShadow: '2px 2px 0px 2px rgba(56, 49, 47, 0.05)' }}
            >
              <h2
                className="mb-4 text-[24px] font-semibold text-[var(--color-primary-strong)]"
                style={{ fontFamily: 'Fields, system-ui, sans-serif', lineHeight: '30px' }}
              >
                Account
              </h2>

              <div className="flex gap-8">
                <div className="w-[200px] shrink-0">
                  <nav className="flex flex-col gap-1">
                    {accountSubTabs.map((tab) => {
                      const isActive = tab.id === activeSubTab;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveSubTab(tab.id)}
                          className={`
                            rounded-[var(--radius-xx-small)] px-3 py-2 text-left text-[14px] leading-[20px] transition-colors
                            ${
                              isActive
                                ? 'bg-[var(--surface-neutral-xx-weak)] font-semibold text-[var(--color-primary-strong)]'
                                : 'text-[var(--text-neutral-strong)] hover:bg-[var(--surface-neutral-xx-weak)]'
                            }
                          `}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="flex-1">{renderMainContent()}</div>
              </div>
            </div>
          ) : (
            <div className="rounded-[var(--radius-medium)] bg-[var(--surface-neutral-white)] p-8">
              <h2
                className="mb-6 border-b border-[var(--border-neutral-x-weak)] pb-6 text-[22px] font-semibold text-[var(--color-primary-strong)]"
                style={{ fontFamily: 'Fields, system-ui, sans-serif', lineHeight: '30px' }}
              >
                {activeNavItem?.label || 'Settings'}
              </h2>
              {renderMainContent()}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Settings;
