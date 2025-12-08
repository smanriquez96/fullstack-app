import ApiFetcher from '../api'
import { SERVICE_REGISTRY_BASE_URL } from './constants'
import { default as ServiceRegistryService } from './service'

const serviceRegistryService = new ServiceRegistryService(new ApiFetcher(SERVICE_REGISTRY_BASE_URL))

export default serviceRegistryService
