import { useLanguage } from '@/hooks/use-language';

export default function ROICalculator() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-blue-50 dark:from-primary/10 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {t('roi-title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            {t('roi-subtitle')}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              
              {/* Calculator */}
              <div className="space-y-8">
                <div className="space-y-6">
                  {/* Average Service Fee */}
                  <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                      {t('roi-avg-service')}
                    </span>
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      $199
                    </span>
                  </div>

                  {/* Agent Cost */}
                  <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                      {t('roi-agent-cost')}
                    </span>
                    <span className="text-2xl font-bold text-red-600 dark:text-red-400">
                      -$99
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="border-t-2 border-gray-300 dark:border-gray-600"></div>

                  {/* Profit */}
                  <div className="flex justify-between items-center p-6 bg-green-50 dark:bg-green-900/20 rounded-lg border-2 border-green-200 dark:border-green-800">
                    <span className="text-xl font-bold text-green-800 dark:text-green-400">
                      {t('roi-profit')}
                    </span>
                    <span className="text-3xl font-bold text-green-600 dark:text-green-400">
                      $100
                    </span>
                  </div>

                  {/* ROI */}
                  <div className="flex justify-between items-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-2 border-blue-200 dark:border-blue-800">
                    <span className="text-xl font-bold text-blue-800 dark:text-blue-400">
                      {t('roi-percentage')}
                    </span>
                    <span className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                      201%
                    </span>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="text-center md:text-left space-y-6">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-xl blur-xl"></div>
                  <div className="relative bg-gradient-to-br from-primary to-blue-600 text-white p-8 rounded-xl">
                    <h3 className="text-3xl font-bold mb-4">
                      2X ROI
                    </h3>
                    <p className="text-xl font-semibold opacity-95">
                      {t('roi-catchline')}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-gray-600 dark:text-gray-300">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>One treatment sold = Agent paid for</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Two treatments = 201% ROI achieved</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Every additional sale = Pure profit</span>
                  </div>
                </div>
                
                <div className="pt-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                    * Based on average dental treatment pricing
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}