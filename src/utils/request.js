import axios from 'axios'
// 创建 axios 实例
const instance = axios.create({
  baseURL: 'http://47.108.58.48',
  timeout: 600000
})
// 添加请求拦截器
instance.interceptors.request.use(
  (config) => {
    // 对请求做点什么
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)
// 添加响应拦截器
instance.interceptors.response.use(
  (response) => {
    // 对响应做点什么
    return response
  },
  (error) => {
    // 对错误做点什么
    return Promise.reject(error)
  }
)
// 导出⾃定义请求函数
export default ({ url, method, data, params, header }) => {
  return instance({
    url,
    method,
    data,
    params,
    header
  })
}
