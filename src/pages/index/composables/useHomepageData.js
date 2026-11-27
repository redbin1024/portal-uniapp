import { ref } from 'vue';
import { getEnterpriseList, getcaseList } from '@/api/activity';

export function useHomepageData() {
  const enterpriseList = ref({});
  const caseDataList = ref([]);
  const casesLoading = ref(true);

  async function fetchEnterpriseList() {
    try {
      const response = await getEnterpriseList({ pageSize: 10, pageNum: 1 });
      const enterprise = response?.rows?.[0];
      if (!enterprise) return;
      enterpriseList.value = enterprise;
      uni.setStorageSync('videoEnabled', enterprise.videoEnabled);
    } catch (error) {
      console.error('获取首页企业信息失败:', error);
    }
  }

  async function fetchCaseList() {
    try {
      const response = await getcaseList({ pageSize: 10, pageNum: 1 });
      if (Array.isArray(response?.rows)) caseDataList.value = response.rows;
    } catch (error) {
      console.error('获取首页客户案例失败:', error);
    } finally {
      casesLoading.value = false;
    }
  }

  function initAllData() {
    return Promise.all([fetchEnterpriseList(), fetchCaseList()]);
  }

  return { enterpriseList, caseDataList, casesLoading, initAllData };
}
