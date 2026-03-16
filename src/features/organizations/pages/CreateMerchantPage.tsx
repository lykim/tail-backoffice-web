import { useNavigate } from '@tanstack/react-router';
import { CreateMerchantForm } from '@/features/organizations/components/CreateMerchantForm';

export function CreateMerchantPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Create Merchant</h1>
      <div className="max-w-lg">
        <CreateMerchantForm
          onSuccess={() => {
            setTimeout(() => navigate({ to: '/' }), 1500);
          }}
        />
      </div>
    </div>
  );
}
